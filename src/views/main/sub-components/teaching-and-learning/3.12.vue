<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
      <v-card-text>
        <p class="subtitle-1">
          Check the emerging technologies used by your institution in teaching and learning. 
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
                    
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in response_form" :key="index+Math.random()"
                >
                  <td>{{ item.technology }}</td>
                  <td class="text-center text-align-center pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center"
                        label=""
                        value="Yes"
                      ></v-checkbox>
                    </div>
                  </td>
                </tr>
                <tr>
                    <td colspan="2" class="text-center pa-0">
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
                    <ValidationProvider v-slot="{ errors }" name="Other field">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.technology"
                        outlined
                        dense
                        label="Please specify"
                        hide-details="auto"
                      ></v-text-field>
                    </ValidationProvider>
                    </td>
                    <td class="text-left text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              class="align-center justify-center  "
                              label=""
                              value="Yes"
                              v-model="item.value"
                              readonly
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
      </ValidationObserver>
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
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})

export default {
  name: 'Question_3_12',

  data() {
    return {
      column: null,
      title: '3.12 Emerging Technologies Used in Teaching and Learning',
      subtitle: 'Which of the following emerging technologies is/are used by your institution in teaching and learning?',

      previous: '/client/survey/form/section_3/11',
      next: '',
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
        {
          technology: 'None',
          value: ''
        },
      ],
      q: 'q_12',

      others: [
        {
          id: null,
          technology: "",
          value: '',
        }
      ],
      selected_index: null,
      dialog_validation: false,
    };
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
        this.evaluateOthers();
        // this.saveOthers();
      },
    },

    otherData(newValue){
      if(newValue.length){
        this.others[0].value = "Yes";
      }
      else{
        this.others[0].value = "";
      }
    }

  },

  computed: {
    otherData() {
      return this.others[0].technology;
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


  created() {
    this.getResponse_3();
  },

  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('submitDomain');
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },

    // saveOthers: _.debounce(() => {
    //   EventBus.$emit('saveOthers');
    // },400),

    // activateEventListener(){
    //   EventBus.$on('saveOthers', () => {
    //     this.saveReponse_3(false);
    //   });
    // },
    evaluateOthers(){
      this.others.forEach(item => {
        let index = this.others.indexOf(item);
        if(item.technology.length > 0){
          this.others[index].value = 'Yes';
        }
      });
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {        
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_3(true)
        //       .then(() => {
        //         this.$router.push(val);
        //       })
        //     }
        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      })
      .$on('submitDomain', (val) => {
        try {
          if(val == 'Teaching and Learning'){
            if(this.formIsValid()){
              this.$refs.formObserver.validate().then((res) => {
                if(res){
                  this.saveReponse_3(true)
                  .then(() => {
                      EventBus.$emit('showAlert', { status: true, type: 'success', message: `Responses for the Teaching and Learning domain have been saved successfully.`});
                    // this.$router.push(val);
                  })
                }
              })
            }
            else{
              this.confirmation_dialog.title = 'Field(s) are required'
              this.dialog_validation = true;
              this.confirmation_dialog.color = 'red';
              this.confirmation_dialog.message = `Kindly choose at least one item for the <strong>emerging technologies</strong>.`;
            }
          }
        } catch (error) {
          console.log(error);
        }
      })
    },



    formIsValid(){    

      let responses = this.response_form.filter((val) => val.value && val.value != '')

      if(responses.length > 0){
        return true;
      }

      return false;
    },


    addMore(){
      this.others.push({  
          id: null,
          technology: "",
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
          this.response_form[this.response_form.indexOf(value)].value = 'Yes';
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