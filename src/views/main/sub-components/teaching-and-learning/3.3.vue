<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-form :disabled="isClosed">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have adequate resources for digital teaching and learning?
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
                  v-for="(item, index) in response_form" :key="index+Math.random"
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
                      <v-text-field
                        v-model="item.resource"
                        dense
                        outlined
                        label="Please specify"
                        hide-details
                      >

                      </v-text-field>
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
      </v-form>
    </v-card>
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

export default {
  name: 'Question_3_3',

  data() {
    return {
      column: null,
      title: '3.3 Resources for Teaching and Learning',
      subtitle: 'Our institution has adequate resources (peopleware, hardware, software, among others) for digital teaching and learning.',

      previous: '/client/survey/form/section_3/2',
      next: '/client/survey/form/section_3/4',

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
      dialog_validation: false,
      /** Confirmation Dialog Ends */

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

      q: 'q_3',

      others: [
        {
          id: null,
          resource: null,
          value: ''
        }
      ],
      selected_index: null,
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
    this.getResponse_3();
  },



  watch: {
    response_form: {
      deep: true,
      handler() {
        console.log();
        // this.saveReponse_3();
      },
    },

    others: {
      deep: true,
      handler() {
        console.log();
        // this.saveOthers();
      },
    },
  },

  
  beforeDestroy() {
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },



  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      // EventBus.$on('saveOthers', () => {
      //   this.saveReponse_3(false);
      // });
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {        
        //   if(this.formIsValid()){
        //     this.saveReponse_3(true)
        //     .then(() => {
        //       this.$router.push(val);
        //     })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please check the value(s) of the following:<br><br> <ul>';
            
        //     this.response_form.forEach(element => {       
        //       if(!element.value || element.value == ''){
        //         message += `<li>${element.resource}</li>`;
        //       }
        //     });
        
        //     message += '</ul>';
        //     this.confirmation_dialog.title = 'Fields are required'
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
      let is_valid = true; 
      this.response_form.forEach(element => {
        if(element.value == '' || !element.value){
          is_valid = false;
        }
      });


      return is_valid;
    },

    addMore(){
      this.others.push({
          id: null,
          resource: "",
          value: "Yes",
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


    formatResponse(value){
      try {
        value.resources.forEach(element => {
        let value = this.response_form.find((val) => val.resource == element.resource);
        if(value){
          this.response_form[this.response_form.indexOf(value)].value = element.status;
        }
      });
      } catch (error) {
        console.log(error);
      }

      try {
        let others = value.resources.filter((value) => value.others == 1);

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
      } catch (error) {
        console.log(error)
      }
    },


    getResponse_3(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_3', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_3(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_3', { responses: this.response_form, others: this.others, q: this.q })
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