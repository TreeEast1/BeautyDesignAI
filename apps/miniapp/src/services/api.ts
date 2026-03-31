import Taro from '@tarojs/taro';
import { API_BASE, MOCK_MODE } from '@/config/env';
import { DISCLAIMER_SECTIONS, PROJECT_CATALOG, STYLE_PRESETS } from '@aesthetic-mirror/shared';

type FaceAnalysisSummary = import('@aesthetic-mirror/shared').FaceAnalysisSummary;
type SelectedProjectInput = import('@aesthetic-mirror/shared').SelectedProjectInput;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function getToken() {
  return Taro.getStorageSync('token');
}

type RequestOptions = {
  method?: Taro.request.Option['method'];
  data?: unknown;
  header?: Record<string, string>;
};

type CatalogResponse = {
  projects: typeof PROJECT_CATALOG;
  styles: typeof STYLE_PRESETS;
  disclaimers: typeof DISCLAIMER_SECTIONS;
  featureFlags: {
    allowFunMode: boolean;
    watermark: boolean;
  };
};

type GenerationJobResponse = {
  id: string;
  status: string;
};

type GenerationPollResponse = {
  id: string;
  status: string;
  previewResults: Array<{
    imageUrl: string;
    compareCardUrl: string;
    thumbnailUrl: string;
  }>;
};

type SummaryResponse = Record<string, string>;

async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const response = await Taro.request<T>({
    url: `${API_BASE}${url}`,
    method: options.method ?? 'GET',
    data: options.data,
    header: {
      Authorization: getToken() ? `Bearer ${getToken()}` : '',
      ...(options.header || {})
    }
  });
  return response.data;
}

export const api = {
  async boot() {
    const token = getToken();
    if (token) {
      return token;
    }

    if (MOCK_MODE) {
      Taro.setStorageSync('token', 'mock-token');
      return 'mock-token';
    }

      const result = await request<{ token: string }>('/auth/guest', {
      method: 'POST',
      data: { nickname: '小程序访客', ageConfirmed: true }
    });
    Taro.setStorageSync('token', result.token);
    return result.token;
  },

  async fetchCatalog(): Promise<CatalogResponse> {
    if (MOCK_MODE) {
      return {
        projects: PROJECT_CATALOG,
        styles: STYLE_PRESETS,
        disclaimers: DISCLAIMER_SECTIONS,
        featureFlags: {
          allowFunMode: true,
          watermark: true
        }
      };
    }
    return request('/catalog');
  },

  async analyzeImage(): Promise<FaceAnalysisSummary> {
    await wait(900);
    return {
      accepted: true,
      faceCount: 1,
      frontalScore: 0.92,
      blurScore: 0.18,
      occlusionScore: 0.08,
      requiresAgeConfirmation: true,
      reasons: []
    };
  },

  async createGeneration(payload: {
    imageId: string;
    projects: SelectedProjectInput[];
    stylePresetId?: string;
    mode: 'consultation' | 'fun';
  }): Promise<GenerationJobResponse> {
    if (MOCK_MODE) {
      await wait(800);
      const mockJob = {
        id: 'mock-job',
        status: 'PROCESSING'
      };
      Taro.setStorageSync('mock-job-payload', payload);
      return mockJob;
    }
    return request('/generations', { method: 'POST', data: payload });
  },

  async pollGeneration(jobId: string): Promise<GenerationPollResponse> {
    if (MOCK_MODE) {
      await wait(1200);
      const localImage = Taro.getStorageSync('selected-image') as string;
      return {
        id: jobId,
        status: 'SUCCEEDED',
        previewResults: [
          {
            imageUrl: localImage,
            compareCardUrl: localImage,
            thumbnailUrl: localImage
          }
        ]
      };
    }
    return request(`/generations/${jobId}`);
  },

  async fetchSummary(jobId: string): Promise<SummaryResponse> {
    if (MOCK_MODE) {
      await wait(500);
      return {
        selectedGoals: '鼻梁立体感提升、下颌线精修',
        visibleChangeSummary: '整体变化偏自然，重点提升鼻梁清晰度与下颌线利落感。',
        styleKeywords: '自然焕颜、柔和高级、上镜',
        consultationSuggestions: '面诊时可重点沟通希望保留的个人辨识度，以及对变化强度的接受范围。',
        riskReminder: 'AI 结果受拍摄角度、光线、基础条件与实际方案影响较大。',
        disclaimer: '仅供视觉参考，不构成医疗建议或效果承诺。'
      };
    }
    return request(`/generations/${jobId}/summary`);
  }
};
