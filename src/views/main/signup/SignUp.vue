<template>
  <v-row>
    <v-col cols="12" lg="12" xl="12" class="d-flex align-center">
      <v-container>
        <div class="text-center">
          <img width="85" height="85" src="@/assets/images/icon/ched.png" />
        </div>
        <div>
          <v-spacer class="my-5"></v-spacer>
          <h2 class="font-weight-bold mt-4 blue-grey--text text--darken-2">Complete Sign Up</h2>
          <v-spacer class="my-2"></v-spacer>
          <v-divider></v-divider>
        </div>

        <v-card>
          <v-card-title>
            DX - Survey: BASELINE DATA ON DIGITAL TRANSFORMATION OF HIGHER EDUCATION INSTITUTIONS: MINDANAO SUCs
          </v-card-title>
          <v-card-text>
            <ValidationObserver ref="formObserver">
            <v-form ref="form" :disabled="is_processing">
              <v-row>
              <v-col cols="12" lg="6" md="6">
                <label class="text-truncate mb-0 mt-n4">Region *:</label>
                <ValidationProvider v-slot="{ errors }" name="Region" rules="required">
                  <v-autocomplete
                    solo
                    v-model="form.region_id"
                    offset-y
                    background-color="transparent"
                    class="mt-4"
                    :items="formData && formData.regions ? formData.regions : []"
                    :error-messages="errors"
                    item-text="region"
                    item-value="id"
                    label="Region"
                  ></v-autocomplete>
                </ValidationProvider>
              </v-col>
              <v-col cols="12" lg="6" md="6">
                <label class="text-truncate mb-0 mt-n4">Roles *:</label>
                <ValidationProvider v-slot="{ errors }" name="Roles" rules="required">
                  <v-autocomplete
                    solo
                    v-model="form.roles"
                    offset-y
                    background-color="transparent"
                    class="mt-4"
                    :items="roles"
                    :error-messages="errors"
                    item-text="name"
                    item-value="id"
                    label="Roles"
                  ></v-autocomplete>
                </ValidationProvider>
              </v-col>
              <v-col cols="12" lg="12" md="12">
                <label class="text-truncate mb-0 mt-n4">Institution *:</label>
                <ValidationProvider v-slot="{ errors }" name="Institution" rules="required">
                  <v-autocomplete
                    solo
                    v-model="form.institution_id"
                    offset-y
                    background-color="transparent"
                    class="mt-4"
                    :items="institutions"
                    :error-messages="errors"
                    :disabled="selectedRole && selectedRole.name.toLowerCase() == 'ched ro admin'"
                    item-text="institution_name"
                    item-value="id"
                    label="Institution"
                  ></v-autocomplete>
                </ValidationProvider>
              </v-col>
            </v-row>

            <v-card elevation="1">
              <v-card-title class="pb-0">
                <h5><v-icon left>mdi-account</v-icon> Basic Personal Info</h5>
              </v-card-title>
              <v-card-text>
                <v-row>
                  <v-col cols="12" lg="6" sm="6">
                    <v-row class="mt-2">
                      <v-col
                        lg="3"
                        sm="4"
                        cols="12"
                        class="d-flex align-center justify-start justify-md-end py-0"
                      >
                        <label class="text-truncate mb-0 mt-n4">First Name *:</label>
                      </v-col>
                      <v-col lg="9" cols="12" sm="8" class="py-0">
                        <ValidationProvider v-slot="{ errors }" name="First Name" rules="required|max:150">
                          <v-text-field
                            v-model="form.first_name"
                            :error-messages="errors"
                            label="First Name"
                            class="mt-4 mb-0"
                            solo
                            :disabled="is_processing"
                            focusable
                          ></v-text-field>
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
                        <label class="text-truncate mb-0 mt-n4">Middle Name :</label>
                      </v-col>
                      <v-col lg="9" cols="12" sm="8" class="py-0">
                        <ValidationProvider v-slot="{ errors }" name="Middle Name" rules="max:150">
                          <v-text-field
                            v-model="form.middle_name"
                            :error-messages="errors"
                            label="Middle Name"
                            class="mt-4"
                            solo
                            :disabled="is_processing"
                          ></v-text-field>
                        </ValidationProvider>
                      </v-col>
                      <v-col
                        lg="3"
                        sm="4"
                        cols="12"
                        class="d-flex align-center justify-start justify-md-end py-0"
                      >
                        <label class="text-truncate mb-0 mt-n4">Designation *:</label>
                      </v-col>
                      <v-col lg="9" cols="12" sm="8" class="py-0">
                        <ValidationProvider v-slot="{ errors }" name="Designation" rules="required|max:150">
                          <v-text-field
                            v-model="form.designation"
                            :error-messages="errors"
                            label="Designation"
                            class="mt-4"
                            solo
                            :disabled="is_processing"
                          ></v-text-field>
                        </ValidationProvider>
                      </v-col>
                    </v-row>
                  </v-col>
                  <v-col lg="6" cols="12" sm="6">
                    <v-row class="mt-2">
                      <v-col
                        lg="3"
                        cols="12"
                        sm="4"
                        class="d-flex align-center justify-start justify-md-end py-0"
                      >
                        <label class="text-truncate mb-0 mt-n4">Last Name *:</label>
                      </v-col>
                      <v-col lg="9" cols="12" sm="8" class="py-0">
                        <ValidationProvider v-slot="{ errors }" name="Last Name" rules="required|max:150">
                          <v-text-field
                            v-model="form.last_name"
                            :error-messages="errors"
                            label="Last Name"
                            class="mt-4"
                            solo
                            :disabled="is_processing"
                          ></v-text-field>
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
                        <label class="text-truncate mb-0 mt-n4">Extension Name :</label>
                      </v-col>
                      <v-col lg="9" cols="12" sm="8" class="py-0">
                        <ValidationProvider v-slot="{ errors }" name="Extension Name" rules="max:150">
                          <v-text-field
                            v-model="form.extension_name"
                            :error-messages="errors"
                            label="Extension Name"
                            class="mt-4"
                            solo
                            :disabled="is_processing"
                          ></v-text-field>
                          </ValidationProvider>
                      </v-col>
                    </v-row>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
            </v-form>
            </ValidationObserver>
          </v-card-text>
          <v-card-actions>
            <v-btn block large :loading="is_processing" :disabled="is_processing" color="primary" @click="submit()">SUBMIT<v-icon right>mdi-send</v-icon></v-btn>
          </v-card-actions>
        </v-card>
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
  </v-row>
</template>

<script>
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";
import { EventBus } from '@/event_bus';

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
  name: "CompleteSignUp",

  data: () => ({
    form: {
      id: '',
      region_id: '',
      institution_id: '',
      designation: '',
      last_name: '',
      first_name: '',
      middle_name: '',
      extension_name: '',
      roles: [],
    },
    overlay: false,
    dialog_loader: false,
    dialog_sign_in_loader: false,
    is_processing: false,
  }),

  computed: {
    formData(){
      return this.$store.getters.GET_FORM_DATA;
    },
    GET_USER(){
      return this.$store.getters.GET_USER;
    },

    institutions(){
      if(this.form.region_id){
        return this.formData.institutions.filter((val) => val.region_id == this.form.region_id);
      }

      return [];
    },
    selectedRole(){

      if(this.formData && this.formData.roles){
        return this.formData.roles.find((val) => val.id == this.form.roles)
      }
      

      return null;
    },

    roles(){
      if(this.formData && this.formData.roles){
        return this.formData.roles.filter((val) => val.name != 'SUPER ADMIN');

      }
      return [];
    }
  },

  watch: {
    selectedRole(newValue) {
      try {
        if(newValue && newValue.name.toLowerCase() == 'ched ro admin'){
          this.form.institution_id = this.formData.institutions.find((val) => val.institution_name == 'CHED REGIONAL OFFICE' && val.region_id == this.form.region_id).id;
        }
        else{
          this.form.institution_id = '';
        }
      } catch (error) {
        console.log();
      }
    },
  },


  created(){
    this.setAppTitle();
    this.getRegisterFormData();
    this.fillForm();
  },

  

  methods: {
    setAppTitle(){
      document.title = "DX-Survey - Complete Sign Up";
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

    fillForm(){
      this.form.id = this.GET_USER.id;
      this.form.last_name = this.GET_USER.profile.last_name;
      this.form.first_name = this.GET_USER.profile.first_name;
      this.form.middle_name = this.GET_USER.profile.middle_name;
      this.form.extension_name = this.GET_USER.profile.extension_name;
    },

    getRegisterFormData(){
      this.$store.dispatch('getFormData');
    },

    dispatchGetUserProfile(){
      return new Promise((resolve, reject) => {
          this.$store.dispatch('getUserProfile')
          .then((response) => {
            this.$store.commit('SET_USER_PROFILE', response.data)
            resolve(response.data);
          })
          .catch((error) => {
            console.log(error)
            reject(error);
          });
      })
    },

    async getUserProfile(){
      return await this.dispatchGetUserProfile();
    },
    
    submit() {
      this.$refs.formObserver.validate().then((res) => {
          if(res){
            this.is_processing = true;
            this.$store.dispatch('completeRegistration', this.form)
            .then((response) => {
              this.is_processing = false;
              this.getUserProfile().then((res) => {
                this.$router.push({ path: "/account/pending"})
                .catch(() => {});
                  setTimeout(() => {
                    location.reload();
                  }, 500);
              });
            })
            .catch((error) => {
              this.is_processing = false;
              
              if(error.response.status && error.response.status == 422){
                if(error.response.data.errors.last_name !== undefined){
                    this.$refs.observer.setErrors({
                      "Last Name": error.response.data.errors.last_name
                    });
                }
                if(error.response.data.errors.middle_name !== undefined){
                    this.$refs.observer.setErrors({
                      "Middle Name": error.response.data.errors.middle_name
                    });
                }
                if(error.response.data.errors.first_name !== undefined){
                    this.$refs.observer.setErrors({
                      "First Name": error.response.data.errors.first_name
                    });
                }
                if(error.response.data.errors.extension_name !== undefined){
                    this.$refs.observer.setErrors({
                      "Extension Name": error.response.data.errors.extension_name
                    });
                }
                if(error.response.data.errors.region_id !== undefined){
                    this.$refs.observer.setErrors({
                      "Region": error.response.data.errors.region_id
                    });
                }
                if(error.response.data.errors.roles !== undefined){
                    this.$refs.observer.setErrors({
                      "Roles": error.response.data.errors.roles
                    });
                }
                if(error.response.data.errors.designation !== undefined){
                    this.$refs.observer.setErrors({
                      "Designation": error.response.data.errors.designation
                    });
                }
                if(error.response.data.errors.institution_id !== undefined){
                    this.$refs.observer.setErrors({
                      "Institution": error.response.data.errors.institution_id
                    });
                }

                EventBus.$emit('showAlert', { status: true, type: 'error', message: 'Some fields may be required or there are invalid inputs... Please review...'});
              }
              else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
                EventBus.$emit('showAlert', { status: true, type: 'error', message: 'Something went wrong while processing your request! Please check your internet connection or try again later. If unsolved, contact the system administrator for support'});
              }
              else{
                EventBus.$emit('showAlert', { status: true, type: 'error', message: 'Something went wrong while processing your request! Please check your internet connection or try again later. If unsolved, contact the system administrator for support'});
              }
            })
          }
          else{
            EventBus.$emit('showAlert', { status: true, type: 'error', message: `Some fields may be required! Please review your inputs.`});
          }
      })
    },
  },
};
</script>