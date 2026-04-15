<template>
  <div>

    <v-card elevation="1">
      <v-alert
        border="left"
        color="indigo"
        dark
        style="font-size:20px;"
      >
      {{ title }}
      </v-alert>
    </v-card>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
    <v-card elevation="1" class="mt-2">
      <v-card-text>
        <p class="subtitle-1">
          Our institution has adequate resources (peopleware, hardware, software, among others) for the development and management of Institutional Support Systems.
        </p>
        <v-card-text>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">
                    Resources
                  </th>
                  <th class="text-center">
                    Yes
                  </th>
                  <th class="text-center">
                    No
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item,index) in response_form" :key="index+Math.random"
                >
                  <td> {{ item.resource }} </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        value="Yes"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        value="No"
                      ></v-checkbox>
                    </div>
                  </td>
                </tr>
                <tr>
                    <td colspan="3" class="text-center pa-0">
                      <v-alert color="indigo" dark class="ma-0">
                        <v-row align="center">
                          <v-col class="grow pa-0 text-left ml-2">
                            Others, please specify
                          </v-col>
                          <v-col class="shrink pa-0">
                            <v-btn :disabled="isClosed" @click="addMore()" color="success" class="mr-4">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                          </v-col>
                        </v-row>
                      </v-alert>
                    </td>
                  </tr>
                  <tr
                    v-for="(item, index) in others"
                    :key="index"
                  >
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <ValidationProvider v-slot="{ errors }" :name="`Response for other field no. ${index+1}`" :rules="item.value && item.value.length > 0 ? 'required' : ''" class="w-100">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.resource"
                        dense
                        outlined
                        label="Please specify"
                        hide-details="auto"
                      >

                      </v-text-field>
                      </ValidationProvider>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        value="Yes"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="item.value"
                              class="align-center justify-center  "
                              value="No"
                            ></v-checkbox>
                          </div>
                        </v-col>
                        <v-col class="shrink pa-0">
                          <template v-if="index > 0 || others.length > 1">
                            <v-btn :disabled="isClosed" small fab color="error" class="ml-2 shrink" @click="remove(index, item)"><v-icon>mdi-delete</v-icon></v-btn>
                          </template>
                        </v-col>
                      </div>
                    </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-card-text>
      </v-card-text>
    </v-card>

    <v-card elevation="1" class="mt-4">
      <v-card-title>
        {{ title_2 }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have a regular (<i>e.g. annual</i>) budget for the digitization of Institutional Support Systems?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for this item" rules="required" class="w-100">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form_2.value"
        >
          <v-radio
            label="Yes"
            value="Yes"
          ></v-radio>
          <v-card-text class="pa-0 pl-8" v-if="response_form_2.value == 'Yes'">
            <ValidationProvider v-slot="{ errors }" name="Average amount for the last 5 years" :rules="response_form_2.value == 'Yes' ? 'required' : ''" class="w-100">
            <v-text-field
                :error-messages="errors"
                v-model="response_form_2.value_2"
                outlined
                dense
                class="pt-0"
                label="Average amount for the last 5 years"
                hide-details="auto"
                @keypress="numbersOnly"
              >
              </v-text-field>
            </ValidationProvider>
          </v-card-text>
          <v-radio
            label="No"
            :class="response_form_2.value == 'Yes' ? 'pt-4' : ''"
            value="No"
          ></v-radio>
        </v-radio-group>
        </ValidationProvider>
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
          <v-btn color="primary" @click="removeConfirmed()">Yes</v-btn>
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
  name: 'Question_5_2',

  data() {
    return {
      column: null,
      title: '5.2 Resources for Development and Management of Institutional Support Systems',
      subtitle: 'Our institution has adequate resources (peopleware, hardware, software, among others) for the development and management of Institutional Support Systems.',
      title_2: '',
      subtitle_2: 'Does your institution have a regular annual budget for the development and management of Institutional Support Systems?',

      previous: '/client/survey/form/section_5/1',
      next: '/client/survey/form/section_5/3',

      overlay: false,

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

      others: [
        {
          id: null,
          resource: "",
          value: "",
        }
      ],


      response_form: [
        {
          resource: 'Peopleware (Human Resource)',
          value: ''
        },
        
        {
          resource: 'Hardware',
          value: ''
        },
        {
          resource: 'Software',
          value: ''
        },
      ],
      q: 'q_2',
      selected_index: null,
      dialog_validation: false,

      response_form_2: {
        value: null,
        value_2: null,
      },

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
    this.getResponse_5();
  },

  watch: {
    response_form: {
      deep: true,
      handler() {
        console.log();
        // this.saveReponse_5();
      },
    },

    response_form_2: {
      deep: true,
      handler() {
        if(this.response_form_2.value == 'No'){
          this.response_form_2.value_2 = null;
        }
        // this.saveReponse_5(true, true);
      },
    },

    others: {
      deep: true,
      handler(values) {
        // this.saveOthers();
        values.forEach(item => {
          let index = this.others.indexOf(item);
          if(item.resource && item.resource.length > 0 && (!item.value || item.value.length == 0)){
            this.others[index].value = 'Yes';
          }
        });
      },
    },
  },
  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 5 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {  
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_5(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please check at least one entry of the following:<br> <ul>';

        //     this.response_form.forEach(item => {   
        //       if(!item.value || item.value == ''){
        //         message += `<li>${item.resource}</li>`;
        //       }
        //     });

        //     this.others.forEach(item => {   
        //       if((item.resource && item.resource.length > 0) && (!item.value || item.value == '')){
        //         message += `<li>${item.resource}</li>`;
        //       }
        //     });
            
        //     message += '</ul>';

        //     this.confirmation_dialog.title = 'Field(s) are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `${message}`;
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

      for (let index = 0; index < this.others.length; index++) {
        let item = this.others[index];
        console.log(item);
        if((item.resource && item.resource.length > 0) && (item.value == '' || !item.value)){
          isValid = false;
          break;
        }
      }


      return isValid;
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

    addMore(){
      this.others.push({  
          id: null,
          resource: "",
          value: "",
        })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.resource){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.resource}</strong> ?`;
      }
      else{
        this.others.splice(index, 1);
      }
    },

    removeConfirmed(){
      this.others.splice(this.selected_index, 1);
      this.confirmation_dialog.show = false;
    },


    formatResponse(values){
      try {
        let resources = values.find((val) => val.question_id == 85);
        if(resources){
            resources.resources.forEach(element => {
              let value = this.response_form.find((val) => val.resource == element.resource);
              if(value){
                this.response_form[this.response_form.indexOf(value)].value = element.status;
              }
            });
            let others = resources.resources.filter((value) => value.others == 1);

            if(others.length > 0){
              others = others.map((value) => {
                return {
                  id: value.id,
                  resource: value.resource,
                  value: value.status
                }
              });

              this.others = others;
            } 
          }

          let response_2 = values.find((val) => val.question_id == 86);
          if(response_2){
            this.response_form_2.value = response_2.answer;
          }

          let response_3 = values.find((val) => val.question_id == 87);
          if(response_3){
            this.response_form_2.value_2 = response_3.answer;
          }

        } catch (error) {
          console.log(error);
        }
    },


    getResponse_5(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_5', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_5(showLoading = true, sub_question = false){
      return new Promise((resolve, reject) => {   
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_5', { responses: this.response_form, responses_2: this.response_form_2, others: this.others, q: this.q, sub_question: sub_question})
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
  }
};
</script>

<style lang="scss" scoped>
  thead > tr > th{
    border: 1px solid grey !important;
  }
</style>