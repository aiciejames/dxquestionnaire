<template>
  <div>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Determine the connectivity status of your institution on the following:
        </p>
        <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">
                    Particulars
                  </th>
                  <th class="text-center">
                    Not Connected
                  </th>
                  <th class="text-center">
                    Partially Connected
                  </th>
                  <th class="text-center">
                    Fully Connected
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                v-for="(item,index) in response_form" :key="index+Math.random"
                >
                  <td>{{ item.particular }}</td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        :value="option"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        :value="option_2"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        :value="option_3"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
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
  name: 'Question_6_11',

  data() {
    return {
      column: null,
      title: '6.12 Connectivity Status Between and Among institutions',
      subtitle: '',

      previous: '/client/survey/form/section_6/11',
      next: '',

      overlay: false,

      option: 'Not Connected',
      option_2: 'Partially Connected',
      option_3: 'Fully Connected',

      response_form: [
        {
          particular: 'Within Main Campuses',
          value: ''
        },
        
        {
          particular: 'Within Satellite Campuses',
          value: ''
        },
        {
          particular: 'Main and Satellite Campuses',
          value: ''
        },
        {
          particular: 'Your institution (Main + Satellite Campuses) to some institutions in the Region',
          value: ''
        },
        {
          particular: 'Your institution (Main + Satellite Campuses) to all institutions in the Region',
          value: ''
        },
        {
          particular: 'Your institution (Main + Satellite Campuses) to some institutions in Mindanao',
          value: ''
        },
        {
          particular: 'Your institution (Main + Satellite Campuses) to all institutions in Mindanao',
          value: ''
        },
      ],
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

      q: 'q_12'
    };
  },

  computed: {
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

  created() {
    this.getResponse_6();
  },

  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('submitDomain');
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  watch: {
    response_form: {
      deep: true,
      handler() {
        this.saveReponse_6();
      },
    },
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 6 })
    },

    activateEventListener(){
      EventBus.$on('submitDomain', (val) => {
        // try {
        //   if(val == 'Sustainability and Resiliency of Operations'){
        //     if(this.formIsValid()){
        //       this.$refs.formObserver.validate().then((res) => {
        //         if(res){
        //           this.saveReponse_6(true)
        //           .then(() => {
        //               EventBus.$emit('showAlert', { status: true, type: 'success', message: `Responses for the Sustainability and Resiliency of Operations domain have been saved successfully.`});
        //             // this.$router.push(val);
        //           })
        //         }
        //       })
        //     }
        //     else{
        //       let message = null;
        //       message = 'Please review your input(s) of the following:<br> <ul>';

        //       this.response_form.forEach(item => {   
        //         if(!item.value || item.value == ''){
        //           message += `<li>${item.particular}</li>`;
        //         }
        //       });
              
        //       message += '</ul>';

        //       this.confirmation_dialog.title = 'Field(s) are required'
        //       this.dialog_validation = true;
        //       this.confirmation_dialog.color = 'red';
        //       this.confirmation_dialog.message = `${message}`;
        //     }
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
      });
    },


    formIsValid(){  
      let isValid = true;
      for (let index = 0; index < this.response_form.length; index++) {
        let item = this.response_form[index];
        
        if(item.value == '' || !item.value){
          isValid = false;
          break;
        }
      }


      return isValid;
    },

    formatResponse(value){
      try {
        value.particulars.forEach(element => {
        let value = this.response_form.find((val) => val.particular == element.particular);
        if(value){
          this.response_form[this.response_form.indexOf(value)].value = element.status;
        }
      });
      } catch (error) {
        console.log(error);
      }
    },


    getResponse_6(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_6', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_6(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_6', { responses: this.response_form, q: this.q })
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