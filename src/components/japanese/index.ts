// Ma (間) Spacing Components
export { MaLayout, type MaLayoutProps } from './MaLayout';
export { BreathingRoom, type BreathingRoomProps } from './BreathingRoom';
export { ContemplativeSpace, type ContemplativeSpaceProps } from './ContemplativeSpace';
export { VisualRhythm, type VisualRhythmProps } from './VisualRhythm';

// Wabi-sabi (侘寂) Components
export { ImperfectionBeauty, type ImperfectionBeautyProps } from './ImperfectionBeauty';
export { TemporalChange, type TemporalChangeProps } from './TemporalChange';
export { NaturalTexture, type NaturalTextureProps } from './NaturalTexture';
export { OrganicShape, type OrganicShapeProps } from './OrganicShape';

// Kanso (簡素) Components
export { EssentialLayout, type EssentialLayoutProps } from './EssentialLayout';
export { MinimalNavigation, type MinimalNavigationProps } from './MinimalNavigation';
export { PureContent, type PureContentProps } from './PureContent';
export { SimpleFocus, type SimpleFocusProps } from './SimpleFocus';

// Type exports for component integration
export type JapaneseAestheticComponent = 
  | 'MaLayout'
  | 'BreathingRoom' 
  | 'ContemplativeSpace'
  | 'VisualRhythm'
  | 'ImperfectionBeauty'
  | 'TemporalChange'
  | 'NaturalTexture'
  | 'OrganicShape'
  | 'EssentialLayout'
  | 'MinimalNavigation'
  | 'PureContent'
  | 'SimpleFocus';

export type AestheticMode = 'ma' | 'wabi-sabi' | 'kanso';
export type CulturalMode = 'traditional' | 'modern' | 'fusion';
export type SeasonalMode = 'spring' | 'summer' | 'autumn' | 'winter';

// Wabi-sabi principles enum
export type WabiSabiPrinciple = 'fukanzen' | 'mujō' | 'fukanbi';

// Component composition utilities
export const createJapaneseAestheticLayout = (mode: AestheticMode = 'ma') => {
  return {
    // Ma components
    MaLayout,
    BreathingRoom,
    ContemplativeSpace,
    VisualRhythm,
    // Wabi-sabi components
    ImperfectionBeauty,
    TemporalChange,
    NaturalTexture,
    OrganicShape,
    // Kanso components
    EssentialLayout,
    MinimalNavigation,
    PureContent,
    SimpleFocus,
    mode,
  };
};

// Integrated Wabi-sabi + Ma composition configuration
export const createWabiSabiLayout = (
  imperfectionLevel: number = 0.3,
  temporalEnabled: boolean = true,
  maIntegration: boolean = true
) => {
  return {
    components: {
      ImperfectionBeauty,
      TemporalChange,
      NaturalTexture,
      OrganicShape,
    },
    defaultProps: {
      imperfectionBeauty: {
        imperfectionLevel,
        maIntegration,
        wabiSabiPrinciples: ['fukanzen', 'mujō', 'fukanbi'] as WabiSabiPrinciple[],
      },
      temporalChange: {
        realTimeAging: temporalEnabled,
        maTemporalIntegration: maIntegration,
        culturalMode: 'japanese' as CulturalMode,
      },
      naturalTexture: {
        aestheticPrinciple: 'wabi-sabi',
        imperfectionLevel,
        maIntegration,
      },
      organicShape: {
        wabiSabiIntegration: true,
        imperfectionLevel,
        maSpacing: maIntegration,
        designPrinciple: 'shizen',
      },
    },
  };
};

// Kanso (簡素) Minimalist Layout Configuration
export const createKansoLayout = (
  reductionLevel: 'minimal' | 'moderate' | 'aggressive' = 'moderate',
  maIntegration: boolean = true,
  wabiSabiBalance: boolean = false
) => {
  return {
    components: {
      EssentialLayout,
      MinimalNavigation,
      PureContent,
      SimpleFocus,
    },
    defaultProps: {
      essentialLayout: {
        reduction: reductionLevel,
        maIntegration,
        wabiSabiBalance,
        aestheticHarmony: 'unified' as const,
        principles: ['kanso', ...(maIntegration ? ['ma'] : []), ...(wabiSabiBalance ? ['wabi-sabi'] : [])] as ('ma' | 'wabi-sabi' | 'kanso')[],
      },
      minimalNavigation: {
        reduction: reductionLevel,
        maIntegration,
        wabiSabiIntegration: wabiSabiBalance,
        aestheticBalance: wabiSabiBalance ? 'kanso-wabi-sabi' as const : 'kanso' as const,
      },
      pureContent: {
        distractionElimination: reductionLevel === 'aggressive' ? 'complete' as const : 'moderate' as const,
        maIntegration,
        wabiSabiIntegration: wabiSabiBalance,
        unifiedAesthetics: true,
        principles: ['kanso', ...(maIntegration ? ['ma'] : []), ...(wabiSabiBalance ? ['wabi-sabi'] : [])] as ('ma' | 'wabi-sabi' | 'kanso')[],
      },
      simpleFocus: {
        cognitiveLoadReduction: reductionLevel === 'aggressive' ? 'aggressive' as const : 'moderate' as const,
        maIntegration: maIntegration ? 'harmonious' as const : 'none' as const,
        kansoWabiSabiBalance: wabiSabiBalance,
        unifiedAesthetics: true,
        principles: ['kanso', ...(maIntegration ? ['ma'] : []), ...(wabiSabiBalance ? ['wabi-sabi'] : [])] as ('ma' | 'wabi-sabi' | 'kanso')[],
      },
    },
  };
};