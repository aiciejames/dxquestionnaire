<template>
  <v-row>
    <!-- <v-col cols="12" lg="12" xl="12">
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
    </v-col> -->
    
    <v-col cols="12" lg="12" xl="12" class="d-flex align-center">
      <v-container>
        <div class="text-center">
          <img width="85" height="85" src="@/assets/images/icon/ched.png"/>
        </div>
        <div>
          <v-spacer class="my-5"></v-spacer>
          <h2 class="font-weight-bold mt-4 blue-grey--text text--darken-2">A. SUC's Profile</h2>
          <v-spacer class="my-2"></v-spacer>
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
              <v-form ref="form" :disabled="isLoading">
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
                        background-color="transparent"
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
                        background-color="transparent"
                        class="mt-4"
                        :items="institutions"
                        item-text="institution_name"
                        item-value="id"
                        label="Name of SUC"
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
                        background-color="transparent"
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
            title="Location and Topography"
            icon="ti-location-arrow"
            :before-change="validateLocationAndTopographyForm"
            >
            <ValidationObserver ref="locationAndTopographyObserver" @submit.prevent="handleValidation"> 
            <v-form ref="form" :disabled="isLoading">
              <v-row>
                <v-col cols="12" lg="6" sm="6">
                  <ValidationProvider v-slot="{ errors }" name="Latitude" rules="required">
                  <label>Latitude (Y-coordinate) * :</label>
                  <v-text-field
                      v-model="form.latitude"
                      :error-messages="errors"
                      label="Latitude (Y-coordinate)"
                      class="mt-4"
                      solo
                      hint="Latitude (Y-coordinate)"
                      persistent-hint
                  ></v-text-field>        
                </ValidationProvider>  
                  
                </v-col>
                <v-col cols="12" lg="6" sm="6">
                  <ValidationProvider v-slot="{ errors }" name="Longitude" rules="required">
                  <label>Longitude (X-coordinate) * :</label>
                  <v-text-field
                    :error-messages="errors"
                    v-model="form.longitude"
                    label="Longitude (X-coordinate)"
                    class="mt-4"
                    solo
                    hint="Longitude (X-coordinate)"
                    persistent-hint
                  ></v-text-field>
                </ValidationProvider>
                </v-col>                 
                <v-col cols="12" lg="12" sm="12">
                  <v-card>
                    <v-card-title>
                      Total Campus Area with breakdown per topography (in hectares)
                    </v-card-title>
                    <v-card-text>
                      <v-row>
                        <v-col cols="12" md="6" lg="6">
                          <label>Flat * :</label>
                          <ValidationProvider v-slot="{ errors }" name="Flat" rules="required">
                          <v-text-field
                            :error-messages="errors"
                            v-model="form.flat"
                            label="Flat"
                            class="mt-4"
                            solo
                            persistent-hint
                          ></v-text-field>
                        </ValidationProvider>
                        </v-col>
                        <v-col cols="12" md="6" lg="6">
                          <label>Hilly * :</label>
                          <ValidationProvider v-slot="{ errors }" name="Hilly" rules="required">
                          <v-text-field
                            :error-messages="errors"
                            v-model="form.hilly"
                            label="Hilly"
                            class="mt-4"
                            solo
                            persistent-hint
                          ></v-text-field>
                        </ValidationProvider>
                        </v-col>
                        <v-col cols="12" md="6" lg="6">
                          <label>Mountainous * :</label>
                          <ValidationProvider v-slot="{ errors }" name="Mountainous" rules="required">
                          <v-text-field
                            :error-messages="errors"
                            v-model="form.mountainous"
                            label="Mountainous"
                            class="mt-4"
                            solo
                            persistent-hint
                          ></v-text-field>
                        </ValidationProvider>
                        </v-col>
                        <v-col cols="12" md="6" lg="6">
                          <label>Corrugated * :</label>
                          <ValidationProvider v-slot="{ errors }" name="Corrugated" rules="required">
                          <v-text-field
                            :error-messages="errors"
                            v-model="form.corrugated"
                            label="Corrugated"
                            class="mt-4"
                            solo
                            persistent-hint
                          ></v-text-field>
                        </ValidationProvider>
                        </v-col>
                        <v-col cols="12" md="6" lg="6">
                          <label>Wavy * :</label>
                          <ValidationProvider v-slot="{ errors }" name="Wavy" rules="required">
                          <v-text-field
                            :error-messages="errors"
                            v-model="form.wavy"
                            label="Wavy"
                            class="mt-4"
                            solo
                            persistent-hint
                          ></v-text-field>
                        </ValidationProvider>
                        </v-col>
                      </v-row>
                    </v-card-text>
                  </v-card>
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
            <v-form ref="form" :disabled="isLoading">
            <v-row>
              <v-col cols="12" lg="6" sm="6" offset-lg="3" offset-md="3">
                <v-row class="mt-2">
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Student Population for SY 2022-2023 *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Student Population for SY 2022-2023" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="form.total_student_population_for_SY_2022_2023"
                        label="Total Student Population for SY 2022-2023"
                        class="mt-4"
                        solo
                      ></v-text-field>
                    </ValidationProvider>
                  </v-col>
                </v-row>
                <v-row class="mt-2">
                <v-col lg="9" cols="12" sm="8" class="py-0">
                    <label class="mb-0 mt-n4">Total Faculty Members *:</label>
                    <ValidationProvider v-slot="{ errors }" name="Total Faculty Members" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="form.total_faculty_members"
                        label="Total Faculty Members"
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
            End of Institution Profile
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
      total_faculty_members: '',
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
      total_faculty_members: '',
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

    selectedRegion(){
      return this.form.region;
    },

    USER(){
      return this.$store.getters.GET_USER;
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
      return new Promise((resolve, reject) => {
        this.$refs.institutionBasicInfoObserver.validate().then((res) => {
          if(res){
            this.overlay = true;
            this.$store.dispatch('updateInstitutionProfileSection1', this.form)
            .then((response) => {
              this.overlay = false;
              this.$store.commit('SET_USER_PROFILE', response.data)
            })
            .catch((error) => {
              this.overlay = false;
              reject(error);
            })            

            resolve(true);
          }
          else{
            reject(false);
          }
        })
      });
    },

    validateLocationAndTopographyForm: function(){
      return new Promise((resolve, reject) => {
        this.$refs.locationAndTopographyObserver.validate().then((res) => {
          if(res){
            if(res){
              this.overlay = true;
              this.$store.dispatch('updateInstitutionProfileSection1', this.form)
              .then((response) => {
                this.overlay = false;
                this.$store.commit('SET_USER_PROFILE', response.data)
              })
              .catch((error) => {
                this.overlay = false;
                reject(error);
              })            

              resolve(true);
            }
            else{
              reject(false);
            }
          }
          else{
            reject(false);
          }
        })
      });
    },

    validatePopulationForm: function(){
      return new Promise((resolve, reject) => {
        this.$refs.populationFormObserver.validate().then((res) => {
          if(res){
            if(res){
              this.overlay = true;
              this.$store.dispatch('updateInstitutionProfileSection1', this.form)
              .then((response) => {
                this.overlay = false;
                this.$store.commit('SET_USER_PROFILE', response.data)
              })
              .catch((error) => {
                this.overlay = false;
                reject(error);
              })            

              resolve(true);
            }
            else{
              reject(false);
            }
          }
          else{
            reject(false);
          }
        })
      });
    },

    onComplete(){
      this.$router.push('/survey/form');
      // this.$store.dispatch('validateFinalAccount', this.form)
      //   .then((res) => {
      //     this.registerAccount();
      //   })
      //   .catch((error) => {
      //     if(error.response.status && error.response.status == 401){
      //       EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
      //     }
      //     else if(error.response.status && error.response.status == 422){
        
      //       if(error.response.data.errors && error.response.data.errors.contact_number !== undefined){
      //         this.$refs.locationAndTopographyObserver.setErrors({
      //           "Mobile Number": error.response.data.errors.contact_number
      //         });
      //       }
      //       if(error.response.data.errors && error.response.data.errors.email !== undefined){
      //         this.$refs.locationAndTopographyObserver.setErrors({
      //           "E-mail": error.response.data.errors.email
      //         });
      //       }
      //       if(error.response.data.errors && error.response.data.errors.hei !== undefined){
      //         this.$refs.accountDetailFormObserve.setErrors({
      //           "Institution": error.response.data.errors.hei
      //         });
      //       }
      //       if(error.response.data.errors && error.response.data.errors.role_id !== undefined){
      //         this.$refs.accountDetailFormObserve.setErrors({
      //           "Role": error.response.data.errors.role_id
      //         });
      //       }
      //       if(error.response.data.errors && error.response.data.errors.password !== undefined){
      //         this.$refs.accountDetailFormObserve.setErrors({
      //           "Password": error.response.data.errors.password
      //         });
      //       }
      //       if(error.response.data.errors && error.response.data.errors.password_confirmation !== undefined){
      //         this.$refs.accountDetailFormObserve.setErrors({
      //           "Confirm Password": error.response.data.errors.password_confirmation
      //         });
      //       }
      //       EventBus.$emit('showAlertDialog', 'The system could not process your request! Please review your inputs', 'error', true);
      //     }
      //     else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
      //       EventBus.$emit('showAlertDialog', 'The system could not process your request right now! Please try again later or  check your internet connection. If unsolved, contact the system administrator for support', 'error', true);
      //     }
      //     else{
      //       EventBus.$emit('showAlertDialog', 'The system could not process your request right now! Please try again later or  check your internet connection. If unsolved, contact the system administrator for support', 'error', true);
      //     }
      //   })
    },

    // numbersOnly(evt) {
    //   const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    //   const keyPressed = evt.key;
    //   if (!keysAllowed.includes(keyPressed)) {
    //     evt.preventDefault();
    //   } else {
    //     return true;
    //   }
    // },

    // getRegisterFormData(){
    //   this.$store.dispatch('getRegisterFormData')
    //   .then((response) => {
    //     this.sexes = response.data.sexes;
    //     this.roles = response.data.roles.filter((val) => val.name.toLowerCase().includes('registrar'));
    //     this.institutions = response.data.institutions.filter((val) => !val.institution_name.toLowerCase().includes('ched'))
    //   })
    //   .catch((error) => {
    //     EventBus.$emit('showAlertDialog', 'The system was unable to fetch form data fields! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //   });
    // },

    // dispatchGetUserProfile(){
    //   return new Promise((resolve, reject) => {
    //       this.$store.dispatch('getUserProfile')
    //       .then((response) => {
    //         this.$store.commit('setUserProfile', response.data)
    //         resolve(response.data);
    //       })
    //       .catch((error) => {
    //         console.log(error)
    //         reject(error);
    //       });
    //   })
    // },

    // registerAccount(){
    //   this.setLoaderState(true);
    //   this.$store.dispatch('registerAccount', this.form)
    //         .then((response) => {
    //           this.setLoaderState(false)
    //           this.setSigninLoaderState(true)
    //           this.$store.dispatch('signingIn', this.form)
    //           .then((response) => {
    //             this.setSigninLoaderState(false)
    //             this.getUserProfile().then((res) => {
    //               if(res && res.institutions.length){
    //                 if(this.$store.getters.getUser 
    //                   && this.$store.getters.getUser.account_status
    //                   && this.$store.getters.getUser.account_status.status
    //                   && this.$store.getters.getUser.account_status.status.toLowerCase() == 'pending'
    //                   ){
    //                     EventBus.$emit('showAlertDialog', 'Your account has been created successfully and is waiting for approval!', 'success', true);
    //                     setTimeout(() => {
    //                       this.$router.push({name : 'PendingAccount'}).catch();
    //                     }, 1000);
    //                 }
    //                 else if(this.$store.getters.getUser 
    //                   && this.$store.getters.getUser.account_status
    //                   && this.$store.getters.getUser.account_status.status
    //                   && this.$store.getters.getUser.account_status.status.toLowerCase() == 'deactivated'
    //                   ){
    //                   this.$router.push({name : 'DeactivatedAccount'}).catch();
    //                 }
    //                 else{
    //                   setTimeout(() => {
    //                     this.$router.push({name : 'mainApp'}).catch();
    //                   }, 100);
    //                 }

    //               }
    //               else{
    //                 this.$router.push({name : 'SignUpInstitutionInfo'}).catch();
    //               }
    //             });
    //           })
    //           .catch((error) => {
    //             this.setSigninLoaderState(false)
    //             this.$store.commit("isLoading", false);
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           })
    //         })
    //         .catch((error) => {
    //           this.setLoaderState(false)
    //           this.$store.commit("isLoading", false);
    //           if(error.response.status && error.response.status == 422){
    //             if(error.response.data.errors && error.response.data.errors.contact_number !== undefined){
    //               this.$refs.locationAndTopographyObserver.setErrors({
    //                 "Mobile Number": error.response.data.errors.contact_number
    //               });
    //             }
    //             if(error.response.data.errors && error.response.data.errors.email !== undefined){
    //               this.$refs.locationAndTopographyObserver.setErrors({
    //                 "E-mail": error.response.data.errors.email
    //               });
    //             }
    //             if(error.response.data.errors && error.response.data.errors.hei !== undefined){
    //               this.$refs.accountDetailFormObserve.setErrors({
    //                 "Institution": error.response.data.errors.hei
    //               });
    //             }
    //             if(error.response.data.errors && error.response.data.errors.role_id !== undefined){
    //               this.$refs.accountDetailFormObserve.setErrors({
    //                 "Role": error.response.data.errors.role_id
    //               });
    //             }
    //             if(error.response.data.errors && error.response.data.errors.password !== undefined){
    //               this.$refs.accountDetailFormObserve.setErrors({
    //                 "Password": error.response.data.errors.password
    //               });
    //             }
    //             if(error.response.data.errors && error.response.data.errors.password_confirmation !== undefined){
    //               this.$refs.accountDetailFormObserve.setErrors({
    //                 "Confirm Password": error.response.data.errors.password_confirmation
    //               });
    //             }
    //             EventBus.$emit('showAlertDialog', 'The system could not process your request! Please review your inputs', 'error', true); 
    //           }
    //           else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           }
    //           else{
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           }
    //         })
    // },

    // async getUserProfile(){
    //   return await this.dispatchGetUserProfile();
    // },
    
    // submit() {
    //   this.$refs.observer.validate().then((res) => {
    //       if(res){
    //         this.$store.commit("isLoading", true);
    //         this.$store.dispatch('registerAccount', this.form)
    //         .then((response) => {
    //           this.$store.dispatch('signingIn', this.form)
    //           .then((response) => {
    //             this.getUserProfile().then((res) => {
    //               if(res && res.institutions.length){
    //                 if(this.$store.getters.getUser 
    //                   && this.$store.getters.getUser.account_status
    //                   && this.$store.getters.getUser.account_status.status
    //                   && this.$store.getters.getUser.account_status.status.toLowerCase() == 'pending'
    //                   ){
    //                     EventBus.$emit('showAlertDialog', 'Your account has been created successfully and is waiting for approval!', 'success', true);
    //                     setTimeout(() => {
    //                       this.$router.push({name : 'PendingAccount'}).catch();
    //                     }, 1000);
    //                 }
    //                 else if(this.$store.getters.getUser 
    //                   && this.$store.getters.getUser.account_status
    //                   && this.$store.getters.getUser.account_status.status
    //                   && this.$store.getters.getUser.account_status.status.toLowerCase() == 'deactivated'
    //                   ){
    //                   this.$router.push({name : 'DeactivatedAccount'}).catch();
    //                 }
    //                 else{
    //                   setTimeout(() => {
    //                     this.$router.push({name : 'mainApp'}).catch();
    //                   }, 100);
    //                 }

    //               }
    //               else{
    //                 this.$router.push({name : 'SignUpInstitutionInfo'}).catch();
    //               }
    //             });
    //           })
    //           .catch((error) => {
    //             this.$store.commit("isLoading", false);
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           })
    //         })
    //         .catch((error) => {
    //           this.$store.commit("isLoading", false);
    //           if(error.response.status && error.response.status == 422){
    //             if(error.response.data.errors.last_name !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "Last Name": error.response.data.errors.last_name
    //                 });
    //             }
    //             if(error.response.data.errors.first_name !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "First Name": error.response.data.errors.first_name
    //                 });
    //             }
    //             if(error.response.data.errors.contact_number !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "Mobile Number": error.response.data.errors.contact_number
    //                 });
    //             }
    //             if(error.response.data.errors.email !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "E-mail": error.response.data.errors.email
    //                 });
    //             }
    //             if(error.response.data.errors.password !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "Password": error.response.data.errors.password
    //                 });
    //             }
    //             if(error.response.data.errors.role_id !== undefined){
    //                 this.$refs.observer.setErrors({
    //                   "Role": error.response.data.errors.roles
    //                 });
    //             }

    //             EventBus.$emit('showAlertDialog', 'Some fields may be required or there are invalid inputs... Please review...', 'error', true);  
    //           }
    //           else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           }
    //           else{
    //             EventBus.$emit('showAlertDialog', 'Something went wrong while signing up! Please check your internet connection or try again later. If unsolved, contact the system administrator for support', 'error', true);
    //           }
    //         })
    //       }
    //   })
    // },

    showAddSUCLevellingFormDialog(){
      EventBus.$emit('showSUCLevellingFormDialog')
    },

    setFormValues(){
      if(this.form.institution){
        let institution = this.FORM_DATA.institutions.find((val) => val.id == this.form.institution);
        if(institution){
          this.form.institution_type = institution.institution_type_id;
          this.form.levelling = institution.levelling_id;
        }
      }
      else{
        this.form.institution_type = "";
        this.form.levelling = "";
      }
    },

    setFormFormValuesFromSession(){
      if(this.USER.profile && this.USER.profile.institution){
        this.form.region  = this.USER.profile.institution.region_id;
        this.form.institution = this.USER.profile.institution.id;
        this.form.address = this.USER.profile.institution.address;

        if(this.USER.profile.institution.topography){
          this.form.latitude = this.USER.profile.institution.topography.latitude;
          this.form.longitude = this.USER.profile.institution.topography.longitude;
          this.form.flat = this.USER.profile.institution.topography.flat;
          this.form.hilly = this.USER.profile.institution.topography.hilly;
          this.form.mountainous = this.USER.profile.institution.topography.mountainous;
          this.form.corrugated = this.USER.profile.institution.topography.corrugated;
          this.form.wavy = this.USER.profile.institution.topography.wavy;
        }
        if(this.USER.profile.institution.population){
          this.form.total_student_population_for_SY_2022_2023 = this.USER.profile.institution.population.total_number_of_student;
          this.form.total_faculty_members = this.USER.profile.institution.population.total_number_of_faculty_members;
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
    form: {
      deep: true,
      handler() {
        this.setFormValues();
      },
    },

    FORM_DATA: {
      deep: true,
      handler() {
        this.setFormFormValuesFromSession();
      },
    },

    selectedRegion(){
      this.clearSelectedValues();
    }
  },
};
</script>