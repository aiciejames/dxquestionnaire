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
          {{ subtitle }}
        </p>
        <v-card-text>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th rowspan="2" class="text-left">
                    Institutional Support Systems
                  </th>
                  <th class="text-left" colspan="4">
                    Please check the appropriate mode:
                  </th>
                </tr>
                <tr>
                  <th>
                    In-House
                  </th>
                  <th>
                    Outsourced
                  </th>
                  <th>
                    Rental
                  </th>
                  <th>
                    Others, please specify
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                v-for="(item,index) in response_form" :key="index+Math.random"
                >
                  <td> {{ item.mode }} </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="In-House"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="Outsourced"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="Rental"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-text-field
                        :readonly="(item.value == 'In-House' || item.value == 'Outsourced' || item.value == 'Rental') ? true : false"
                        v-model="item.other"
                        solo
                        hide-details="auto"
                      >
                      </v-text-field>
                    </div>
                  </td>
                </tr>
                <tr>
                    <td colspan="5" class="text-center pa-0">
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
                      <v-text-field
                        v-model="item.mode"
                        outlined
                        dense
                        label="Please specify"
                        hide-details="auto"
                      ></v-text-field>
                    </td>
                    <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="In-House"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="Outsourced"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="Rental"
                        :disabled="item.other && item.other != '' ? true : false"
                      ></v-checkbox>
                    </div>
                  </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-md-flex justify-center align-center">
                            <v-text-field
                              :readonly="(item.value == 'In-House' || item.value == 'Outsourced' || item.value == 'Rental') ? true : false"
                              v-model="item.other"
                              solo
                              hide-details="auto"
                            >

                            </v-text-field>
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

    <!-- Error Dialog -->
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
    <!-- Error Dialog Ends -->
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
  name: 'Question_5_7',

  data() {
    return {
      column: null,
      title: '5.7 Mode of Development and Management',
      subtitle: 'How did your institution develop, operate and manage your Institutional Support Systems ?',

      previous: '/client/survey/form/section_5/6',
      next: '/client/survey/form/section_5/8',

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
          mode: "",
          value: "",
          other: '',
        }
      ],

      q: 'q_7',


      response_form: [
        {
          mode: 'Procurement',
          value: '',
          other: '',
        },
        
        {
          mode: 'Scholarships/Grant/Financial Aid',
          value: '',
          other: '',
        },
        {
          mode: 'Student Admissions and Registration',
          value: '',
          other: '',
        },
        {
          mode: 'Library Management',
          value: '',
          other: '',
        },
        {
          mode: 'Website and Online Content Development',
          value: '',
          other: '',
        },
        {
          mode: 'Materials and Inventory',
          value: '',
          other: '',
        },
        {
          mode: 'Digitalized Payments',
          value: '',
          other: '',
        },
        {
          mode: 'Digital Signatures',
          value: '',
          other: '',
        },
        {
          mode: 'Online Surveys and Polls',
          value: '',
          other: '',
        },
        {
          mode: 'Schedule Management System',
          value: '',
          other: '',
        },
        {
          mode: 'Security and Protection',
          value: '',
          other: '',
        },
        {
          mode: 'Alumni Information System',
          value: '',
          other: '',
        },
        {
          mode: 'External Affairs Management',
          value: '',
          other: '',
        },
        {
          mode: 'IEC Productions',
          value: '',
          other: '',
        },
      ],

      selected_index: null,
      dialog_validation: false,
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
      handler(values) {
        values.forEach(value => {
          let index = this.response_form.indexOf(value);
          if(value.other && value.other != ''){
            this.response_form[index].value = '';  
          }

          if(value.value == 'In-House' || value.value == 'Outsourced' || value.value == 'Rental'){
            this.response_form[index].other = '';
          }
          this.saveOthersSpecified();
        });
     
      },
    },

    others: {
      deep: true,
      handler() {
        this.saveOthers();
      },
    },
  },

      
  beforeDestroy() {
    EventBus.$off('saveOthersSpecified');
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {

    saveOthersSpecified: _.debounce(() => {
      EventBus.$emit('saveOthersSpecified');
    },700),

    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 5 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      EventBus.$on('saveOthers', () => {
        // this.saveReponse_5(false);
      })
      .$on('validateForm', (val) => {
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
        //     message = 'Kindly choose an appropriate mode of the following:<br> <ul>';

        //     this.response_form.forEach(item => {   
        //       if((!item.value || item.value == '') && (!item.other || item.other == '')){
        //         message += `<li>${item.mode}</li>`;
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
      })
      .$on('saveOthersSpecified', () => {
        // this.saveReponse_5();
      })
    },



    formIsValid(){    
      let isValid = true;
      for (let index = 0; index < this.response_form.length; index++) {
        let item = this.response_form[index];
        
        if((!item.value || item.value == '') && (!item.other || item.other == ''))
        {
          isValid = false;
          break;
        }
      }


      return isValid;
    },

    addMore(){
      this.others.push({  
          id: null,
          mode: "",
          value: "",
          other: ""
        })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.mode){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.mode}</strong> ?`;
      }
      else{
        this.others.splice(index, 1);
      }
    },

    removeConfirmed(){
      this.others.splice(this.selected_index, 1);
      this.confirmation_dialog.show = false;
    },


    formatResponse(value){
      try {
        value.modes.forEach(element => {
        let value = this.response_form.find((val) => val.mode == element.mode);
        if(value){
          if(!(element.status == 'In-House' || element.status == 'Outsourced' || element.status == 'Rental')){
            this.response_form[this.response_form.indexOf(value)].other = element.status;
          }
          else{
            this.response_form[this.response_form.indexOf(value)].value = element.status;
          }
        }
      });
      } catch (error) {
        console.log(error);
      }

      try {
        let others = value.modes.filter((value) => value.others == 1);

        if(others.length > 0){
          others = others.map((value) => {
            return {
              id: value.id,
              mode: value.mode,
              value: (value.status == 'In-House' || value.status == 'Outsourced' || value.status == 'Rental') ? value.status : '',
              other: !(value.status == 'In-House' || value.status == 'Outsourced' || value.status == 'Rental') ? value.status : ''
            }
          });

          this.others = others;
        } 
      } catch (error) {
        console.log(error)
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
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_5(showLoading = true){
      return new Promise((resolve, reject) => {        
        this.$store.dispatch('saveReponse_5', { responses: this.response_form, others: this.others, q: this.q })
        .then((response) => {
          resolve(response);
        })
        .catch((error) => {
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