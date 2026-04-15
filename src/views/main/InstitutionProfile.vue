<template>
  <v-row>  
    <v-col cols="12" lg="12" xl="12" class="d-flex align-center">
      <v-container>
        <div class="text-center">
          <img width="85" height="85" src="@/assets/images/icon/ched.png"/>
        </div>
        <div>
          <div class="d-flex align-center mt-4">
            <h2 class="font-weight-bold blue-grey--text text--darken-2">A. SUC's Profile</h2>
            <v-spacer class="my-2"></v-spacer>
            <template v-if="!isSUCAdmin">
              <v-btn text to="/client/survey/form/1" color="primary">Go to Questionnaire <v-icon right>mdi-arrow-right</v-icon></v-btn>
            </template>
          </div>
          <v-spacer class="my-5"></v-spacer>
          <v-divider></v-divider>
        </div>

        <!--*Form Wizard -->
        <form-wizard
          @on-complete="onComplete"
          handleErrorMessage
          color="#164CA2"
          stepSize="sm"
          error-color="#e74c3c"
          title=""
          subtitle=""
        >
          <tab-content
            title="Basic Information"
            icon="ti-home"
            :rules="false"
            :before-change="validateFormDetail"
            >
            <ValidationObserver ref="institutionBasicInfoObserver" @submit.prevent="handleValidation"> 
              <v-form ref="form" :disabled="isLoading||isClosed">
              <v-row>
                <v-col cols="12" lg="6" sm="6">
                  <v-row class="mt-2">
                    <v-col
                      lg="3"
                      sm="4"
                      cols="12"
                      class="d-flex align-center justify-start justify-md-end py-0"
                    >
                      <label class="text-truncate mb-0 mt-n4">Region *:</label>
                    </v-col>
                    <v-col lg="9" cols="12" sm="8" class="py-0">
                      <ValidationProvider v-slot="{ errors }" name="Region" rules="required">
                      <v-autocomplete
                        :items="FORM_DATA.regions"
                        v-model="form.region"
                        :error-messages="errors"
                        solo
                        offset-y
                        class="mt-4"
                        item-text="region"
                        item-value="id"
                        label="Region"
                      ></v-autocomplete>
                      </ValidationProvider>
                    </v-col>
                  </v-row>
                  <v-row class="mt-2">
                    <v-col
                      lg="3"
                      sm="4"
                      cols="12"
                      class="d-flex align-center justify-start justify-md-end py-0"
                    >
                      <label class="text-truncate mb-0 mt-n4">Name of SUC *:</label>
                    </v-col>
                    <v-col lg="9" cols="12" sm="8" class="py-0">
                      <ValidationProvider v-slot="{ errors }" name="Name of SUC" rules="required">
                      <v-autocomplete
                        v-model="form.institution"
                        :error-messages="errors"
                        solo
                        offset-y
                        class="mt-4"
                        :items="institutions"
                        item-text="institution_name"
                        item-value="id"
                        label="Name of SUC"
                        @change="setFormValues()"
                      ></v-autocomplete>
                    </ValidationProvider>
                    </v-col>
                  </v-row>
                  <v-row class="mt-2">
                    <v-col
                      lg="3"
                      sm="4"
                      cols="12"
                      class="d-flex align-center justify-start justify-md-end py-0"
                    >
                      <label class="text-truncate mb-0 mt-n4">Type of SUC * :</label>
                    </v-col>
                    <v-col lg="9" cols="12" sm="8" class="py-0">
                      <ValidationProvider v-slot="{ errors }" name="Type of SUC" rules="required">
                      <v-autocomplete
                        :error-messages="errors"
                        solo
                        v-model="form.institution_type"
                        offset-y
                        class="mt-4"
                        :items="FORM_DATA.institution_types"
                        item-text="institution_type"
                        item-value="id"
                        label="Type of SUC"
                      ></v-autocomplete>
                    </ValidationProvider>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols="12" lg="6" sm="6">
                  <v-row class="mt-2">
                    <v-col
                      lg="3"
                      cols="12"
                      sm="4"
                      class="d-flex align-center justify-start justify-md-end py-0"
                    >
                      <label class="text-truncate mb-0 mt-n4">SUC Levelling *:</label>
                    </v-col>
                    <v-col lg="9" cols="12" sm="8" class="py-0">
                      <div class="d-flex align-center">
                        <div class="w-100">
                          <ValidationProvider v-slot="{ errors }" name="SUC Levelling" rules="required">
                            <v-autocomplete
                              item-text="levelling"
                              item-value="id"
                              :error-messages="errors"
                              v-model="form.levelling"
                              :items="FORM_DATA.levellings"
                              label="SUC Levelling"
                              solo
                              class="mt-4"
                            ></v-autocomplete>
                          </ValidationProvider>
                        </div>
                        <div>
                          <v-btn @click="showAddSUCLevellingFormDialog()" class="mt-n4 ml-2" fab small>
                            <v-icon>mdi-plus</v-icon>
                          </v-btn>
                        </div>
                      </div>
                    </v-col>
                  </v-row>
                  <v-row class="mt-2">
                    <v-col
                      lg="3"
                      sm="4"
                      cols="12"
                      class="d-flex align-center justify-start justify-md-end py-0"
                    >
                      <label class="text-truncate mb-0 mt-n4">Address * :</label>
                    </v-col>
                    <v-col lg="9" cols="12" sm="8" class="py-0">
                      <ValidationProvider v-slot="{ errors }" name="Address" rules="required|max:150">
                      <v-textarea
                        :error-messages="errors"
                        v-model="form.address"
                        label="Address"
                        class="mt-4"
                        solo
                        rows="2"
                      ></v-textarea>
                      </ValidationProvider>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              </v-form>
            </ValidationObserver>   
          </tab-content>
          <tab-content
            title="Population"
            icon="ti-user"
            :before-change="validatePopulationForm"
            >
            <ValidationObserver ref="populationFormObserver" @submit.prevent="handleValidation"> 
            <v-form ref="form" :disabled="isLoading||isClosed">
            <v-row>
              <v-col cols="12" lg="6" sm="6" offset-lg="3" offset-md="3">
                <v-row class="mt-2">
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Student Population for SY 2022-2023, 1st Semester *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Student Population for SY 2022-2023, 1st Semester" rules="required">
                      <v-text-field
                        @keypress="numbersOnly"
                        :error-messages="errors"
                        v-model="form.total_student_population_for_SY_2022_2023"
                        label="Total Student Population for SY 2022-2023, 1st Semester"
                        class="mt-4"
                        solo
                      ></v-text-field>
                    </ValidationProvider>
                  </v-col>
                </v-row>
                <v-row class="mt-2">
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Full-time Faculty Members *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Full-time Faculty Members" rules="required">
                      <v-text-field
                        @keypress="numbersOnly"
                        :error-messages="errors"
                        v-model="form.total_full_time_faculty_members"
                        label="Total Full-time Faculty Members"
                        class="mt-4"
                        solo
                      ></v-text-field>
                    </ValidationProvider>
                  </v-col>
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Part-time Faculty Members *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Part-time Faculty Members" rules="required">
                      <v-text-field
                        @keypress="numbersOnly"
                        :error-messages="errors"
                        v-model="form.total_part_time_faculty_members"
                        label="Total Part-time Faculty Members"
                        class="mt-4"
                        solo
                      ></v-text-field>
                    </ValidationProvider>
                  </v-col>
                </v-row>

                <v-row class="mt-2">
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Non-Teaching Personnel *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Non-Teaching Personnel" rules="required">
                      <v-text-field
                        @keypress="numbersOnly"
                        :error-messages="errors"
                        v-model="form.total_non_teaching_personnel"
                        label="Total Non-Teaching Personnel"
                        class="mt-4"
                        solo
                      ></v-text-field>
                    </ValidationProvider>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
            </v-form>
            </ValidationObserver>
          </tab-content>
          <v-btn color="primary" class="text-capitalize" slot="finish">
            {{ isSUCAdmin ? 'Save' : 'Save and Proceed to Questionnaire' }}
          </v-btn>
        </form-wizard>
        <!--* Form Wizard Ends -->    
         
      </v-container>
    </v-col>
    <v-overlay
      :value="overlay"
      >
    </v-overlay>

    <v-dialog
      v-model="dialog_loader"
      hide-overlay
      persistent
      width="480"
    >
      <v-card
        color="primary"
        dark
      >
        <v-card-text
          class="pa-5"
          >
          <p>
            Please wait while the system is processing your request...
          </p>
          <v-progress-linear
            color="white"
            buffer-value="0"
            stream
            class="mb-0"
          ></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="dialog_sign_in_loader"
      hide-overlay
      persistent
      width="480"
    >
      <v-card
        color="primary"
        dark
      >
        <v-card-text
          class="pa-5"
          >
          <p>
            Signing In...
          </p>
          <v-progress-linear
            color="white"
            buffer-value="0"
            stream
            class="mb-0"
          ></v-progress-linear>
        </v-card-text>
      </v-card>
    </v-dialog>

    <SUCLevellingDialog>

    </SUCLevellingDialog>

  </v-row>
</template>

<script>
import { FormWizard, TabContent } from "vue-form-wizard";
import "vue-form-wizard/dist/vue-form-wizard.min.css";
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";
import { EventBus } from '@/event_bus';
import SUCLevellingDialog from './sub-components/pre-made-components/SUCLevellingDialog.vue';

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
    FormWizard,
    TabContent,
    SUCLevellingDialog
  },

  data: () => ({
    form: {
      region: '',
      institution: '',
      institution_type: '',
      levelling: '',
      address: '',
      latitude: '',
      longitude: '',
      flat: '',
      hilly: '',
      mountainous: '',
      corrugated: '',
      wavy: '',
      total_student_population_for_SY_2022_2023: '',
      total_full_time_faculty_members: '',
      total_part_time_faculty_members: '',
      total_non_teaching_personnel: ''
    },

    form_default: {
      region: '',
      institution: '',
      institution_type: '',
      levelling: '',
      address: '',
      latitude: '',
      longitude: '',
      flat: '',
      hilly: '',
      mountainous: '',
      corrugated: '',
      wavy: '',
      total_student_population_for_SY_2022_2023: '',
      total_full_time_faculty_members: '',
      total_part_time_faculty_members: '',
      total_non_teaching_personnel: ''
    },

    overlay: false,
    dialog_loader: false,
    dialog_sign_in_loader: false,
  }),

  computed: {
    isLoading(){
      return this.$store.getters.isLoading;
    },

    FORM_DATA(){
      return this.$store.getters.GET_FORM_DATA;
    },

    institutions(){
      if(this.FORM_DATA.institutions && this.FORM_DATA.institutions.length){
        return this.FORM_DATA.institutions.filter((val) => {
          return val.region_id == this.form.region
        })
      }

      return [];
    },

    isClosed(){
      if(this.FORM_DATA && this.FORM_DATA.form_status && !this.FORM_DATA.form_status.status){
        return true;
      }

      return false;
    },

    selectedRegion(){
      return this.form.region;
    },

    USER(){
      return this.$store.getters.GET_USER;
    },

    selectedInstitution(){
      return this.form.institution;
    },

    isSUCAdmin(){
      if(this.locationAddress == '/admin/institution/profile'){
        return true;
      }
      return false;
    },

    locationAddress(){
      return this.$route.path;
    }
  },

  created(){
    if(this.isLoading){
      this.$store.commit("isLoading", false);
    }
    this.setAppTitle();
    this.getFormData();
    this.getUserProfile();
    this.setFormFormValuesFromSession();
    this.activateEventListener();
    // this.getRegisterFormData();
  },

  

  methods: {
    activateEventListener(){
      EventBus.$on('setNewLevelling', (val) => {
        this.form.levelling = val.id;
      });
    },

    setAppTitle(){
      document.title = "DX-Survey - BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs";
    },

    setLoaderState(val){
      this.overlay = val;
      this.dialog_loader = val;
    },

    setSigninLoaderState(val){
      this.overlay = val;
      this.dialog_sign_in_loader = val;
    },

    handleErrorMessage: function(errorMsg) {
      console.log(errorMsg)
    },


    numbersOnly(evt) {
      const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      const keyPressed = evt.key;
      if (!keysAllowed.includes(keyPressed)) {
        evt.preventDefault();
      } else {
        return true;
      }
    },

    getUserProfile(){
      this.$store.dispatch('getUserProfile')
      .then((response) => {
        this.$store.commit('SET_USER_PROFILE', response.data)
      })
      .catch((error) => {
        console.log(error);
      })
    },

    validateFormDetail: function(val){
      return true;
      // return new Promise((resolve, reject) => {
      //   // this.$refs.institutionBasicInfoObserver.validate().then((res) => {
      //   //   if(res){
      //   //     this.overlay = true;
      //   //     this.$store.dispatch('updateInstitutionProfileSection1', this.form)
      //   //     .then((response) => {
      //   //       this.overlay = false;
      //   //       this.$store.commit('SET_USER_PROFILE', response.data)
      //   //     })
      //   //     .catch((error) => {
      //   //       this.overlay = false;
      //   //       reject(error);
      //   //     })            

      //   //     resolve(true);
      //   //   }
      //   //   else{
      //   //     reject(false);
      //   //   }
      //   // })
      // });
    },

    validatePopulationForm: function(){
      return true;
      // return new Promise((resolve, reject) => {
        // this.$refs.populationFormObserver.validate().then((res) => {
        //   if(res){
        //     if(res){
        //       this.overlay = true;
        //       this.$store.dispatch('updateInstitutionProfileSection1', this.form)
        //       .then((response) => {
        //         this.overlay = false;
        //         this.$store.commit('SET_USER_PROFILE', response.data)
        //       })
        //       .catch((error) => {
        //         this.overlay = false;
        //         reject(error);
        //       })            

        //       resolve(true);
        //     }
        //     else{
        //       reject(false);
        //     }
        //   }
        //   else{
        //     reject(false);
        //   }
        // })
      // });
    },

    onComplete(){
      if(this.isSUCAdmin){
        this.$toast(
          'Institution profile has been saved successfully',
          {
            type: 'success'
          }
        )

      }
      else{
        this.$router.push('/client/survey/form/1')
        setTimeout(() => {
          location.reload();
        }, 2000);
      }
    },

    showAddSUCLevellingFormDialog(){
      EventBus.$emit('showSUCLevellingFormDialog')
    },

    setFormValues(){
      if(this.form.institution){
        let institution = this.FORM_DATA.institutions.find((val) => val.id == this.form.institution);
        if(institution){
          this.form.institution_type = institution.institution_type_id;
          this.form.levelling = institution.levelling_id;
          this.form.address = institution.address;
        }
      }
      else{
        this.form.institution_type = "";
        this.form.levelling = "";
        this.form.address = "";
      }
    },

    setFormFormValuesFromSession(){
      if(this.USER.profile && this.USER.profile.institution){
        this.form.region  = this.USER.profile.institution.region_id;
        this.form.institution = this.USER.profile.institution.id;
        this.form.address = this.USER.profile.institution.address;


        if(this.USER.profile.institution.population){
          this.form.total_student_population_for_SY_2022_2023 = this.USER.profile.institution.population.total_number_of_student;
          this.form.total_full_time_faculty_members = this.USER.profile.institution.population.total_number_of_full_time_faculty_members;
          this.form.total_part_time_faculty_members = this.USER.profile.institution.population.total_number_of_part_time_faculty_members;
          this.form.total_non_teaching_personnel = this.USER.profile.institution.population.total_number_of_non_teaching_personnel;
        }
      }
    },

    clearSelectedValues(){
      this.form_default.region = this.form.region;
      this.form = Object.assign({}, this.form_default);
    },

    getFormData(){
      this.$store.dispatch('getFormData')
    },
  },

  watch: {
    FORM_DATA: {
      deep: true,
      handler() {
        this.setFormFormValuesFromSession();
      },
    },

    selectedRegion(){
      this.clearSelectedValues();
    },

    selectedInstitution(){
      this.setFormValues();
    }
  },
};
</script>