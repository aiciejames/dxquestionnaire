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
                  <th class="text-left">
                    Emerging Technologies
                  </th>
                  <th class="text-center">
                    Already in Use
                  </th>
                  <th class="text-center">
                    We plan to use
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
                  <td>{{ item.technology }}</td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        value="Already in Use"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        value="We plan to use"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        class="align-center justify-center  "
                        label=""
                        value="No"
                        v-model="item.value"
                      ></v-checkbox>
                    </div>
                  </td>
                </tr>
                <tr>
                    <td colspan="4" class="text-center pa-0">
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
                        outlined
                        dense
                        v-model="item.technology"
                        label="Please specify"
                        hide-details
                      ></v-text-field>
                    </td>
                    <td class="pa-2">
                      <div class="d-md-flex justify-center align-center">
                        <v-checkbox
                          class="align-center justify-center  "
                          label=""
                          value="Already in Use"
                          v-model="item.value"
                        ></v-checkbox>
                      </div>
                    </td>
                    <td class="pa-2">
                      <div class="d-md-flex justify-center align-center">
                        <v-checkbox
                          class="align-center justify-center  "
                          label=""
                          value="We plan to use"
                          v-model="item.value"
                        ></v-checkbox>
                      </div>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              class="align-center justify-center  "
                              label=""
                              value="No"
                              v-model="item.value"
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
  name: 'Question_7_1',

  data() {
    return {
      column: null,
      title: '7.1 Emerging Technologies Prioritization',
      subtitle: 'Which of the following emerging technologies would you see as a development priority for your institution? (Please select one option for each item.)',

      previous: '',
      next: '/client/survey/form/section_7/2',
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
          technology: "",
          value: "",
        }
      ],


      response_form: [
        {
          technology: 'Internet of Things (IoT)',
          value: ''
        },
        
        {
          technology: 'Blockchain',
          value: ''
        },
        {
          technology: 'Augmented and Virtual Reality',
          value: ''
        },
        {
          technology: 'Learning analytics',
          value: ''
        },
        {
          technology: 'Big Data',
          value: ''
        },
        {
          technology: 'Artificial Intelligence',
          value: ''
        },
        {
          technology: 'Machine Learning',
          value: ''
        },
        {
          technology: 'Gamification',
          value: ''
        },
        {
          technology: 'Interactive Video',
          value: ''
        },
        {
          technology: 'Smart Examination Portals',
          value: ''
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
    this.getResponse_7_1();
  },
  

  watch: {
    response_form: {
      deep: true,
      handler() {
        this.saveReponse_7_1();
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
    EventBus.$off('validateForm');
    EventBus.$off('saveOthers');
  },
  


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();

  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 7 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },700),

    activateEventListener(){
      EventBus.$on('saveOthers', () => {
        // this.saveReponse_7_1(false);
      })
      .$on('validateForm', (val) => {
        this.$router.push(val);

        // try {
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_7_1(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please review your input(s) of the following:<br> <ul>';

        //     this.response_form.forEach(item => {   
        //       if(!item.value || item.value == ''){
        //         message += `<li>${item.technology}</li>`;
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


      return isValid;
    },

    addMore(){
      this.others.push({  
          id: null,
          technology: "",
          value: "",
        })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.technology){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.technology}</strong> ?`;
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
        value.emerging_technologies.forEach(element => {
        let value = this.response_form.find((val) => val.technology == element.technology);
        if(value){
          this.response_form[this.response_form.indexOf(value)].value = element.status;
        }
      });
      } catch (error) {
        console.log(error);
      }

      try {
        let others = value.emerging_technologies.filter((value) => value.others == 1);

        if(others.length > 0){
          others = others.map((value) => {
            return {
              id: value.id,
              technology: value.technology,
              value: value.status
            }
          });

          this.others = others;
        } 
      } catch (error) {
        console.log(error)
      }
    },


    getResponse_7_1(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_7_1')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_7_1(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_7_1', { responses: this.response_form, others: this.others })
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