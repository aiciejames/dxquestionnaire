<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.9 Establishment of Functional Data Center/s
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1">
    <v-card-text>
      <p class="subtitle-1">
        Does your institution use the cloud in applications and data?
      </p>
      <ValidationProvider v-slot="{ errors }" name="Response to this item # 1" rules="required" class="w-100">
      <v-radio-group
        v-model="response_form.value"
        :error-messages="errors"
        column
      >
        <v-radio
          label="Yes"
          value="Yes"
        ></v-radio>
        <v-radio
          label="No"
          value="No"
        ></v-radio>
      </v-radio-group>
      </ValidationProvider>
    </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have a functional Data Center?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response to this item # 2" rules="required" class="w-100">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_2"
        >
          <v-radio
            label="Yes"
            value="Yes"
            hide-details="auto"
          ></v-radio>
          <v-radio
            label="No"
            value="No"
          ></v-radio>
        </v-radio-group>
      </ValidationProvider>
        <v-card elevation="1" v-if="response_form.value_2 && response_form.value_2 == 'Yes'">
          <v-card-text>
            <ValidationProvider v-slot="{ errors }" name="Response to this item # 3" :rules="response_form.value_2 && response_form.value_2 == 'Yes' ? 'required' : ''" class="w-100">
            <v-text-field
              @keypress="numbersOnly"
              :error-messages="errors"
              v-model="response_form.value_3"
              outlined
              dense
              label="How many sites"
            >
            </v-text-field>
          </ValidationProvider>
            <p class="subtitle-1">
              Please check applicable maintenance set-up:
            </p>
            <v-card-text class="pa-0">
            <ValidationProvider v-slot="{ errors }" name="Response to this item # 4" :rules="response_form.value_2 && response_form.value_2 == 'Yes' ? 'required' : ''" class="w-100">
              <v-checkbox
                :error-messages="errors"
                v-model="response_form.selected"
                label="In-house"
                value="In-house"
                hide-details="auto"
              ></v-checkbox>

              <v-checkbox
                :error-messages="errors"
                v-model="response_form.selected"
                label="Outsourced"
                value="Outsourced"
                hide-details="auto"
              ></v-checkbox>
            </ValidationProvider>
            </v-card-text>
          </v-card-text>

          <v-card-text class="pt-0">
            <p class="subtitle-1">
              Does it have a back-up site?
            </p>
            <v-card-text class="pa-0">
              <ValidationProvider v-slot="{ errors }" name="Response to this item # 5" :rules="response_form.value_2 && response_form.value_2 == 'Yes' ? 'required' : ''" class="w-100">
              <v-radio-group
                :error-messages="errors"
                v-model="response_form.value_4"
                column
              >
                <v-radio
                  label="Yes"
                  value="Yes"
                ></v-radio>
                <v-radio
                  label="No"
                  value="No"
                ></v-radio>
              </v-radio-group>
              </ValidationProvider>
            </v-card-text>
          </v-card-text>
        </v-card>
      </v-card-text>
    </v-card>
    </v-form>
    </ValidationObserver>

    <v-overlay
      :value="overlay"
      >
      <v-progress-circular
        indeterminate
        size="64"
      ></v-progress-circular>
    </v-overlay>

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="confirmation_dialog.show = false" text>Cancel</v-btn>
          <v-btn color="primary" @click="removeConfirmed()" :disabled="is_processing" :loading="is_processing">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="dialog_validation" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="dialog_validation = false" text>Okay</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="dialog_change" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="cancelChange()" text>Cancel</v-btn>
          <v-btn color="primary" @click="changeConfirmed()">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})

export default {
  name: 'Question_2.2.10',

  data() {
    return {

      overlay: false,
      q: 'q_15',

      response_form: {
        value: '',
        value_2: '',
        value_3: '',
        selected: [],
        value_4: ''
      },

      selected_item: null,
      is_processing: false,

      /** Confirmation Dialog */
      confirmation_dialog: {
        icon: 'mdi-alert-circle',
        show: false,
        message: '',
        title: 'Confirmation',
        action: null,
        color: 'primary'
      },
      /** Confirmation Dialog Ends */
      dialog_validation: false,
      dialog_change: false,
      to_be_changed: '',

    };
  },


  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('submitDomain');
  },

  computed: {
    item2Response() {
      return this.response_form.value_2;
    },
    FORM_DATA(){
      return this.$store.getters.GET_FORM_DATA;
    },
    isClosed(){
      if(this.FORM_DATA && this.FORM_DATA.form_status && !this.FORM_DATA.form_status.status){
        return true;
      }

      return false;
    },
  },

  mounted() {
    this.setNavigationButtons();
    this.getResponse_2();
    this.activateEventListener();
  },

  watch: {
    item2Response(newValue){
      if(newValue == 'No' && (this.response_form.selected.length > 0 || (this.response_form.value_3 && this.response_form.value_3 != '') || (this.response_form.value_4 && this.response_form.value_4 != ''))){
        this.showChangeConfirmation();
      }
    }
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_7', next: '', section: 2 })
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

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {      
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //         if(this.formIsValid()){
        //           this.saveReponse_2(true)
        //           .then(() => {
        //             this.$router.push(val);
        //           })
        //         }
        //         else{
        //           this.confirmation_dialog.title = 'Fields are required'
        //           this.dialog_validation = true;
        //           this.confirmation_dialog.color = 'red';
        //           this.confirmation_dialog.message = `Please check at least one entry.`;
        //         }
        //     }

        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      })
      .$on('submitDomain', (val) => {
        try {
          if(val == 'Infrastructures'){
              this.$refs.formObserver.validate().then((res) => {
                if(res){
                  this.saveReponse_2(true)
                  .then(() => {
                      EventBus.$emit('showAlert', { status: true, type: 'success', message: `Responses for the Infrastructures domain have been saved successfully.`});
                    // this.$router.push(val);
                  })
                }
              })
          }
        } catch (error) {
          console.log(error);
        }
      });
    },


    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.dialog_change = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `You are about to change your response into "No". Your prior inputs pertaining to "Yes" will be deleted. <br> Do you want to proceed?`;
    },

    changeConfirmed(){
      this.dialog_change = false;
      this.response_form.value_3 = '';
      this.response_form.selected = [];
      this.response_form.value_4 = '';
    },

    cancelChange(){
      this.response_form.value_2 = "Yes";
      this.dialog_change = false;

    },

    formatResponse(values, others){
      try {
        let response = values.find((val) => val.question_id == 138);
        
        if(response){
          this.response_form.value = response.answer;
        }
        
        response = values.find((val) => val.question_id == 139);
        
        if(response){
          this.response_form.value_2 = response.answer;
        }
        
        response = values.find((val) => val.question_id == 140);
        
        if(response){
          this.response_form.value_3 = response.answer;
        }

        response = values.filter((val) => val.question_id == 141);
        
        if(response){
          this.response_form.selected = response.map((val) => val.answer);
        }
        
        response = values.find((val) => val.question_id == 142);
        
        if(response){
          this.response_form.value_4 = response.answer;
        }

       

      } catch (error) {
        console.log(error);
      }
    },

    getResponse_2(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_2', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_2(showLoading = true){
      return new Promise((resolve, reject) => {
        
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_2', { response: this.response_form, q: this.q})
        .then((response) => {
          this.overlay = false;
          resolve(response);
        })
        .catch((error) => {
          this.overlay = false;
          EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while saving your response! Please try again later`});
          reject(error);
        })
      })
    }
  },
};
</script>

<style lang="scss" scoped>
  thead > tr > th{
    border: 1px solid grey !important;
  }
</style>