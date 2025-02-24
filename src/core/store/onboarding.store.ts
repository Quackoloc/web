import { defineStore } from 'pinia';
import type { Nullable } from '../types/nullable.type.ts';
import { OnboardingSteps } from '../enums/onboarding/steps.enum';
import { OnboardingUsages } from '../enums/onboarding/usages.enum';
import type { CreateColocationDto } from '../dtos/create-colocation.dto.ts';
import { colocationGateway } from '../../config/gateways.config';

interface OnboardingStoreInterface {
  currentStep: OnboardingSteps;
  usage: Nullable<OnboardingUsages>;
  errors: string[];
}

export const useOnboardingStore = defineStore('onboarding', {
  state: (): OnboardingStoreInterface => ({
    currentStep: OnboardingSteps.USAGE,
    usage: null,
    errors: [],
  }),
  getters: {
    canChangeStep(state) {
      switch (state.currentStep) {
        case OnboardingSteps.USAGE:
          return state.usage !== null;
      }
    },
    canGetBackStep(state) {
      return state.currentStep !== OnboardingSteps.USAGE;
    },
  },
  actions: {
    nextStep() {
      switch (this.currentStep) {
        case OnboardingSteps.USAGE:
          this.usage === OnboardingUsages.JOIN_COLOCATION
            ? (this.currentStep = OnboardingSteps.JOIN_COLOCATION)
            : (this.currentStep = OnboardingSteps.SET_INFORMATIONS);
          break;
      }
    },
    backStep() {
      switch (this.currentStep) {
        case OnboardingUsages.JOIN_COLOCATION:
          this.currentStep = OnboardingSteps.USAGE;
          break;
        case OnboardingSteps.SET_INFORMATIONS:
          this.currentStep = OnboardingSteps.USAGE;
          break;
      }
    },
    setUsage(usageToSet: OnboardingUsages) {
      this.usage = usageToSet;
    },
    async createColocation(dto: CreateColocationDto) {
      return await colocationGateway.create(dto);
    },
  },
});
