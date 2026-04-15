<template>
  <v-row>
    <v-col cols="12" lg="12" xl="12" v-if="false">
      <v-container>
        <v-alert
          text
          prominent
          type="warning"
          icon="mdi-information-outline"
          elevation="4"
        >
          <h2>Important Notice!</h2>
          <p>
            This survey is <strong>not</strong> yet accepting responses but you can navigate the sections of this questionnaire so that you will have the idea what are the needed data and information to be provided during the activity on January 31, 2023 at Acacia Hotel, Davao City.
          </p>
        </v-alert>
      </v-container>
    </v-col>

    <v-col cols="12" lg="12" xl="12" class="d-flex align-center">
      <v-container style="height: 100vh;">
        <div class="d-sm-flex align-center text-center mb-5">
          <!-- <img width="70" height="70" src="@/assets/images/icon/ched.png"/> -->
          <div class="text-center ml-5">
            <h1 style="font-size: 25px;" class="primary--text">
              BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs
            </h1>
          </div>
        </div>

        <template v-if="isSUCAdmin">
          <v-btn @click="setQuestionLists()">
            <v-icon left>mdi-format-list-bulleted-square</v-icon>
            Show List of Questions            
          </v-btn>
  
          <div class="my-2"></div>
        </template>
       
        

        <!-- <template v-if="DOMAINS_ASSIGNED.length > 0"> -->
          <div>
            <v-spacer class="my-8"></v-spacer>
            <div class="d-sm-flex align-center">
              <v-alert
                elevation="2"
                border="bottom"
                colored-border
                color="primary lighten-1"
                style="font-size:20px;"
                icon="mdi-arrow-right-drop-circle"
              >
              {{ form_title }}
              </v-alert>
              <v-spacer></v-spacer>
              <!-- <v-btn class="ml-3" color="primary" to="/temp/form">Return To HEI Profile</v-btn> -->
              <!-- <v-btn class="ml-3" color="primary" to="/">Return To Home</v-btn> -->
            </div>
            <v-spacer class="my-5"></v-spacer>
            <v-divider></v-divider>
            <v-spacer class="my-4"></v-spacer>
          </div>
        <!-- </template> -->


        <!-- <template v-if="ROLES.length && ROLES.includes('SUC ADMIN')"> -->
        <template>
          <!--* Tabs -->
          <v-tabs
            background-color="transparent"
            show-arrows
            v-model="tab"
          >
            <template>
              <v-tab href="#tab-1">
                1. LEADERSHIP AND GOVERNANCE
              </v-tab>
            </template>
      
            <template>
              <v-tab href="#tab-2">
                2. INFRASTRUCTURES
              </v-tab>
            </template>
  
            <template>
              <v-tab href="#tab-3">
                3. TEACHING AND LEARNING
              </v-tab>
            </template>
        
            <template>
              <v-tab href="#tab-4">
                4. RESEARCH COMMONS
              </v-tab>
            </template>
        
            <template>
              <v-tab href="#tab-5">
                5. INSTITUTIONAL SUPPORT SYSTEMS
              </v-tab>
            </template>
            <template>
              <v-tab href="#tab-6">
                6. SUSTAINABILITY AND RESILIENCY OF OPERATIONS
              </v-tab>
            </template>
            <template>
              <v-tab href="#tab-7">
                7. OTHERS
              </v-tab>
            </template>
            <!-- ---------------------------------------------------------------------------- -->
            <template>
              <v-tab-item background-color="transparent" value="tab-1">
                <LeadershipAndGovernanceMain></LeadershipAndGovernanceMain>
              </v-tab-item>
            </template>
  
            <template>
              <v-tab-item background-color="transparent" value="tab-2">
                <InfrastructuresMain></InfrastructuresMain>
              </v-tab-item>
            </template>
  
            <template>
              <v-tab-item background-color="transparent" value="tab-3">
                <TeachingAndLearningMain></TeachingAndLearningMain>
              </v-tab-item>
            </template>
            <template>
              <v-tab-item background-color="transparent" value="tab-4">
                <ResearchCommonsMain></ResearchCommonsMain>
              </v-tab-item>
            </template>
            <template>
              <v-tab-item background-color="transparent" value="tab-5">
                <InstitutionalSupportSystemsMain></InstitutionalSupportSystemsMain>
              </v-tab-item>
            </template>
            <template>
              <v-tab-item background-color="transparent" value="tab-6">
                <SustainabilityAndResiliencyOfOperationsMain></SustainabilityAndResiliencyOfOperationsMain>
              </v-tab-item>
            </template>
            <template>
              <v-tab-item background-color="transparent" value="tab-7">
                <OthersMain></OthersMain>
              </v-tab-item>
            </template>
          </v-tabs>   
          <!--* Tabs Ends -->
        </template>

        <template v-if="false">
          <template v-if="DOMAINS_ASSIGNED.length > 0">
            <!--* Tabs -->
            <v-tabs
              background-color="transparent"
              show-arrows
              v-model="tab"
            >
              <template v-if="DOMAINS_ASSIGNED.includes('1. LEADERSHIP AND GOVERNANCE')">
                <v-tab href="#tab-1">
                  1. LEADERSHIP AND GOVERNANCE
                </v-tab>
              </template>
        
              <template v-if="DOMAINS_ASSIGNED.includes('2. INFRASTRUCTURES')">
                <v-tab href="#tab-2">
                  2. INFRASTRUCTURES
                </v-tab>
              </template>
    
              <template  v-if="DOMAINS_ASSIGNED.includes('3. TEACHING AND LEARNING')">
                <v-tab href="#tab-3">
                  3. TEACHING AND LEARNING
                </v-tab>
              </template>
          
              <template v-if="DOMAINS_ASSIGNED.includes('4. RESEARCH COMMONS')">
                <v-tab href="#tab-4">
                  4. RESEARCH COMMONS
                </v-tab>
              </template>
          
              <template v-if="DOMAINS_ASSIGNED.includes('5. INSTITUTIONAL SUPPORT SYSTEMS')">
                <v-tab href="#tab-5">
                  5. INSTITUTIONAL SUPPORT SYSTEMS
                </v-tab>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('6. SUSTAINABILITY AND RESILIENCY OF OPERATIONS')">
                <v-tab href="#tab-6">
                  6. SUSTAINABILITY AND RESILIENCY OF OPERATIONS
                </v-tab>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('7. OTHERS')">
                <v-tab href="#tab-7">
                  7. OTHERS
                </v-tab>
              </template>
              <!-- ---------------------------------------------------------------------------- -->
              <template v-if="DOMAINS_ASSIGNED.includes('1. LEADERSHIP AND GOVERNANCE')">
                <v-tab-item background-color="transparent" value="tab-1">
                  <LeadershipAndGovernanceMain></LeadershipAndGovernanceMain>
                </v-tab-item>
              </template>
    
              <template v-if="DOMAINS_ASSIGNED.includes('2. INFRASTRUCTURES')">
                <v-tab-item background-color="transparent" value="tab-2">
                  <InfrastructuresMain></InfrastructuresMain>
                </v-tab-item>
              </template>
    
              <template  v-if="DOMAINS_ASSIGNED.includes('3. TEACHING AND LEARNING')">
                <v-tab-item background-color="transparent" value="tab-3">
                  <TeachingAndLearningMain></TeachingAndLearningMain>
                </v-tab-item>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('4. RESEARCH COMMONS')">
                <v-tab-item background-color="transparent" value="tab-4">
                  <ResearchCommonsMain></ResearchCommonsMain>
                </v-tab-item>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('5. INSTITUTIONAL SUPPORT SYSTEMS')">
                <v-tab-item background-color="transparent" value="tab-5">
                  <InstitutionalSupportSystemsMain></InstitutionalSupportSystemsMain>
                </v-tab-item>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('6. SUSTAINABILITY AND RESILIENCY OF OPERATIONS')">
                <v-tab-item background-color="transparent" value="tab-6">
                  <SustainabilityAndResiliencyOfOperationsMain></SustainabilityAndResiliencyOfOperationsMain>
                </v-tab-item>
              </template>
              <template v-if="DOMAINS_ASSIGNED.includes('7. OTHERS')">
                <v-tab-item background-color="transparent" value="tab-7">
                  <OthersMain></OthersMain>
                </v-tab-item>
              </template>
            </v-tabs>   
            <!--* Tabs Ends -->
          </template>
        </template>

      </v-container>
    </v-col>

    <v-overlay
      :value="overlay"
      >
    </v-overlay>
  </v-row>
</template>

<script>

import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";
import { EventBus } from '@/event_bus';
import LeadershipAndGovernanceMain from "./sub-components/leadership-and-governance/main.vue";
import InfrastructuresMain from "./sub-components/infrastructures/main.vue";
import TeachingAndLearningMain from "./sub-components/teaching-and-learning/main.vue";
import ResearchCommonsMain from "./sub-components/research-commons/main.vue";
import InstitutionalSupportSystemsMain from "./sub-components/institutional-support-systems/main.vue";
import SustainabilityAndResiliencyOfOperationsMain from "./sub-components/sustainability-and-resiliency-of-operations/main.vue";
import OthersMain from "./sub-components/others/main.vue";

setInteractionMode('eager')
extend('required', {
  ...required,
  message: '{_field_} can not be empty',
})
extend('max', {
  ...max,
  message: '{_field_} may not be greater than {length} characters',
})
extend('email', {
  ...email,
  message: 'Email must be valid',
})
extend('min', {
  ...min,
  message: '{_field_} may not be less than {length} characters',
})
extend('confirmed', {
  ...confirmed,
  message: 'The {_field_} field does not match',
})
extend('digits', {
  ...digits,
  message: '{_field_} must be numeric and exactly 11 digits',
})

export default {
  name: "SignIn",

  components: {
    LeadershipAndGovernanceMain,
    InfrastructuresMain,
    TeachingAndLearningMain,
    ResearchCommonsMain,
    InstitutionalSupportSystemsMain,
    SustainabilityAndResiliencyOfOperationsMain,
    OthersMain
  },

  data: () => ({
    overlay: false,
    dialog_loader: false,
    dialog_sign_in_loader: false,
    form_title: null,
    establishing_platforms_stepper: 1,

  }),

  computed: {
    isLoading(){
      return this.$store.getters.isLoading;
    },

    tab: {
      get() {
        return this.$store.getters.getActiveTab;
      },
      set(val) {
        this.$store.commit('SET_ACTIVE_TAB', val);
      },
    },

    USER(){
      return this.$store.getters.GET_USER;
    },

    ROLES(){
      if(this.USER && this.USER.user_roles){
        return this.USER.user_roles;
      }

      return [];
    },
    
    isSUCAdmin(){
      return this.ROLES.includes('SUC ADMIN');
    },

    DOMAINS_ASSIGNED(){
      // if(this.USER && this.USER.domains.length > 0){
      //     return this.USER.domains.map((val) => val.name);
      // }

      return [];
    }
  },
  
  created(){
    this.setActiveTab();
    this.setAppTitle();
    // this.activateEventListener();
    // this.getActiveUser();
    // this.verifyAssignedDomains();
  },
  

  mounted() {
    this.preselectActiveTab(this.tab);
  },

  methods: {
    setAppTitle(){
      document.title = "DX-Survey - BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs";
    },

    setQuestionLists(){
      EventBus.$emit('setQuestionLists')
    },

    verifyAssignedDomains(){
      try {
        if(this.ROLES.length && this.ROLES.includes('SUC ADMIN')){
          console.log();
        }
        else{
          if(this.DOMAINS_ASSIGNED.length == 0 || !this.DOMAINS_ASSIGNED){
            this.$router.push({ name: 'NoDomainAssigned' });
          }
        }
        
      } catch (error) {
        console.log();
      }
    },

    getActiveUser(){
      this.$store.dispatch('getUserProfile')
          .then((response) => {
            this.$store.commit('SET_USER_PROFILE', response.data)
          })
          .catch((error) => {
          });
    },

    setActiveTab(){
      let active_tab = this.tab;
      switch (active_tab) {
        case 'tab-1':
          this.form_title = "LEADERSHIP AND GOVERNANCE";
          break;
        case 'tab-2':
           this.form_title = "INFRASTRUCTURES";
          break;
        case 'tab-3':
           this.form_title = "TEACHING AND LEARNING";
          break;
        case 'tab-4':
           this.form_title = "RESEARCH COMMONS";
          break;
        case 'tab-5':
           this.form_title = "INSTITUTIONAL SUPPORT SYSTEMS";
          break;
        case 'tab-6':
           this.form_title = "SUSTAINABILITY AND RESILIENCY OF OPERATIONS";
          break;
        case 'tab-7':
           this.form_title = "OTHERS";
          break;
      
        default:
          break;
      }
    },


    activateEventListener(){
      EventBus.$on('proceedToNextSection', (tab) => {
        this.tab = tab;
        this.$store.commit('SET_ACTIVE_TAB', tab);
      })
      .$on('proceedToPreviousSection', (tab) => {
        this.tab = tab;
        this.$store.commit('SET_ACTIVE_TAB', tab);
      })
    },

    preselectActiveTab(val){
      switch (val) {
        case 'tab-1':
          this.$router.push(
            {
              path: '/client/survey/form/1',
              key: Math.random().toString()
            }
          ).catch(() => {});
          break;

        case 'tab-2':
          this.$router.push({
            path: '/client/survey/form/section_2/2_1_1',
            key: Math.random().toString()
          }).catch(() => {});
          break;

        case 'tab-3':
          this.$router.push({
            path: '/client/survey/form/section_3/1',
            key: Math.random().toString()
          }).catch(() => {});
          break;

        case 'tab-4':
          this.$router.push({
            path: '/client/survey/form/section_4/1',
            key: Math.random().toString()
          }).catch(() => {});
          break;

        case 'tab-5':
          this.$router.push({
            path: '/client/survey/form/section_5/1',
            key: Math.random().toString()
          }).catch(() => {});
          break;

        case 'tab-6':
          this.$router.push({
            path: '/client/survey/form/section_6/1',
            key: Math.random().toString()
          }).catch(() => {});
          break;

        case 'tab-7':
          this.$router.push({
            path: '/client/survey/form/section_7/1',
            key: Math.random().toString()
          }).catch(() => {});
          break;
      
        default:
          break;
      }
    },


    redirectToActiveTab(val, state = false){
      switch (val) {
        case 'tab-1':
          this.$router.push(
            {
              path: '/client/survey/form/1',
              key: Math.random().toString()
            }
          ).catch(() => {});
            if(state){
              setTimeout(() => {
              location.reload();
            }, 800);
            }
          break;

        case 'tab-2':
          this.$router.push({
            path: '/client/survey/form/section_2/2_1_1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;

        case 'tab-3':
          this.$router.push({
            path: '/client/survey/form/section_3/1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;

        case 'tab-4':
          this.$router.push({
            path: '/client/survey/form/section_4/1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;

        case 'tab-5':
          this.$router.push({
            path: '/client/survey/form/section_5/1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;

        case 'tab-6':
          this.$router.push({
            path: '/client/survey/form/section_6/1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;

        case 'tab-7':
          this.$router.push({
            path: '/client/survey/form/section_7/1',
            key: Math.random().toString()
          }).catch(() => {});
          if(state){
            setTimeout(() => {
              location.reload();
            }, 800);
          }
          break;
      
        default:
          break;
      }
    },
  },

  watch: {
    tab(val){
      this.setActiveTab(val);
      this.redirectToActiveTab(val);
    },

    DOMAINS_ASSIGNED(){
      this.verifyAssignedDomains();
    }
  },
};
</script>