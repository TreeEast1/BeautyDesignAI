import { PROJECT_CATALOG, STYLE_PRESETS } from '@aesthetic-mirror/shared';

export const PROMPT_VERSION = '2026-04-01';

export const CORE_IDENTITY_PROMPT =
  "Preserve the person's original identity, facial recognizability, baseline face shape, realistic skin texture, natural proportions, and photographic realism. Only simulate subtle aesthetic refinements that correspond to the selected projects.";

export const INTENSITY_PROMPTS = {
  light: 'Apply only subtle and conservative visible refinement with high realism and almost no identity shift.',
  medium: 'Apply moderate but realistic refinement while preserving recognizability and natural anatomy.',
  strong: 'Apply clearly visible refinement but keep facial identity stable, proportions natural, and avoid exaggerated changes.'
} as const;

export const NEGATIVE_PROMPT = [
  'identity drift',
  'over-slimming',
  'exaggerated implants',
  'unrealistic doll face',
  'plastic skin',
  'asymmetrical artifacts',
  'duplicate facial parts',
  'blurry eyes',
  'warped nose',
  'broken jawline',
  'extra fingers or hands',
  'low-resolution artifacts',
  'overexposed skin',
  'distorted teeth',
  'distorted lips',
  'uncanny face deformation',
  'extreme V-line',
  'heavy makeup replacement'
].join(', ');

export const SAFETY_PROMPT =
  'Frame the output as a non-medical visual reference only. Do not imply guaranteed outcomes, diagnosis, treatment certainty, body shaming, coercive beauty messaging, or underage targeting.';

export const PROJECT_PROMPT_MAP = Object.fromEntries(
  PROJECT_CATALOG.map((project) => {
    const mapping: Record<string, string> = {
      nose_bridge_enhancement: 'slightly enhance the nose bridge definition while keeping the original nasal identity',
      nose_tip_refinement: 'refine the nose tip shape with subtle, natural contouring',
      nostril_narrowing: 'slightly reduce the visual width of the nostrils without over-tightening',
      hump_smoothing: 'gently smooth the nasal dorsum transition while preserving realistic structure',
      root_elevation: 'slightly improve radix height and bridge-root transition in a natural way',
      double_eyelid_enhancement: 'naturally define the upper eyelid crease with balanced symmetry',
      eye_opening_effect: 'create a slightly more open and bright eye area without stretching the eye corners unnaturally',
      aegyo_sal_enhancement: 'add a soft and subtle under-eye fullness effect that still looks realistic',
      upper_eyelid_lift: 'create a mild lifted upper eyelid impression with a refreshed look',
      eye_shape_softening: 'soften the eye shape into a gentler and more harmonious contour',
      jawline_refinement: 'gently refine jawline definition with clean natural contour transitions',
      chin_extension: 'slightly improve chin projection and lower-face balance while keeping natural anatomy',
      cheek_contour_softening: 'soften harsh cheek contour transitions to achieve elegant facial harmony',
      lower_face_tightening: 'create a mild tightened lower-face appearance without over-pulling skin',
      masseter_reduction: 'subtly reduce the visual width of the lower jaw and masseter area',
      lip_shape_refinement: 'refine lip contours and lip shape with realistic texture and proportion',
      cupid_bow_enhancement: 'slightly enhance cupid bow definition in a delicate, natural way',
      mouth_corner_lift: 'create a soft mouth-corner lift effect without changing expression unnaturally',
      smoother_skin: 'improve skin smoothness while preserving pores, real texture, and natural tone variation',
      pore_refinement: 'slightly refine visible pore texture while keeping realistic skin detail',
      acne_mark_softening: 'soften acne marks and uneven tone with believable skin texture retention',
      nasolabial_fold_softening: 'gently soften nasolabial fold depth while preserving natural age cues',
      tear_trough_softening: 'soften the tear trough appearance with realistic under-eye anatomy',
      apple_cheek_enhancement: 'add subtle apple-cheek fullness and healthy soft volume'
    };
    return [project.id, mapping[project.id] ?? project.summary];
  })
);

export const STYLE_PROMPT_MAP = Object.fromEntries(STYLE_PRESETS.map((style) => [style.id, style.promptTone]));
