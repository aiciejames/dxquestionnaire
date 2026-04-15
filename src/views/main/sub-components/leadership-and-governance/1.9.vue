<template>
  <div>
    
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
    
      <v-card-text>
        <p class="subtitle-1">
          Does your institution use 
          <v-menu
              v-model="dialog_menu"
              :close-on-content-click="false"
              :nudge-width="200"
              max-width="400px"
              offset-x
              transition="fab-transition"
            >
              <template v-slot:activator="{ on: menu, attrs }">
                <v-tooltip top>
                  <template v-slot:activator="{ on: tooltip }">
                    <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> enterprise platforms </a>
                  </template>
                  <span>Click to view definition/examples</span>
                </v-tooltip>
              </template>

              <v-card color="blue lighten-3">
                <v-card-text>
                  <p class="mb-0">
                    Group of technologies and tools that are used as a base upon which other applications, processes and technologies are developed.” Examples: Google Suite, Microsoft 365, etc.
                  </p>
                </v-card-text>

                <v-divider></v-divider>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn
                    color="primary"
                    text
                    @click="dialog_menu = false"
                  >
                    Close
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-menu>
          to align services to institutional needs?
        </p>
        <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
        <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="isClosed">
          <ValidationProvider v-slot="{ errors }" name="This field" rules="required">
          <v-radio-group
            :error-messages="errors"
            v-model="response_form.question"
            column
          >
          <v-radio
              label="Yes"
              value="Yes"
            ></v-radio>
            <template v-if="response_form.question && response_form.question == 'Yes'">
              <div class="d-flex align-top mt-2 ml-8"
                v-for="(other, index) in others"
                    :key="index"
                >
                <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.question && response_form.question == 'Yes' ? 'required' : ''" class="w-100">
                <v-text-field
                  :error-messages="errors"
                  outlined
                  dense
                  v-model="other.other"
                  label="Please specify"
                >

                </v-text-field>
                </ValidationProvider>
                <template v-if="index > 0 || others.length > 1">
                  <v-btn color="error" class="ml-2" @click="remove(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                </template>
                <template v-if="index == others.length - 1">
                  <v-btn color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                </template>
              </div>
            </template>
            <v-radio
              :class="response_form.question && response_form.question == 'Yes' ? 'mt-5' : ''"
              label="No"
              value="No"
            ></v-radio>
          </v-radio-group>
          </ValidationProvider>
        </v-form>
        </ValidationObserver>
      </v-card-text>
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

export default {
  name: 'Question_8',

  data() {
    return {
      previous: '/client/survey/form/8',
      next: '/client/survey/form/10',
      dialog_menu: false,

      title: '1.9 Enterprise platforms',
      overlay: false,


      response_form: {
        question: null,
      },

      others: [
        {
          id: null,
          other: null,
        }
      ],

      selected_index: null,

      /** Confirmation Dialog */
      confirmation_dialog: {
        icon: 'mdi-alert-circle',
        show: false,
        message: '',
        title: 'Confirmation',
        action: null,
        color: 'primary'
      },
      dialog_change: false,
      /** Confirmation Dialog Ends */

    };
  },

  computed: {
    responded(){
      if(this.response_form.question){
        return true;
      }

      return false;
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

  watch: {
    response_form: {
      deep: true,
      handler() {
        if(this.response_form.question && this.response_form.question == 'No'){
          if(this.others[0].other != ''){
            this.showChangeConfirmation();
          }
          else{
            this.others = [
                            {
                              other: null,
                              id: null,
                            }
                        ];
          }
        }
      },
    },

    // others: {
    //   deep: true,
    //   handler() {
    //     this.saveOthers();
    //   },
    // },
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();

  },

  created() {
    this.getResponse_1_9();
  },

  beforeDestroy() {
    EventBus.$off('saveOthers')
    EventBus.$off('validateForm')
  },
  

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      // EventBus.$on('saveOthers', () => {
      //   this.saveReponse_1_9();
      // });
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_1_9(true)
        //       .then(() => {
        //         this.$router.push(val);
        //       })
        //     }
        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },


    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.dialog_change = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `You are about to change your response into "No". This will remove your previous inputs. Do you want to proceed?`;
    },

    changeConfirmed(){
      this.others = [
                      {
                        other: null,
                        id: null,
                      }
                  ];
      this.dialog_change = false;
    },


    cancelChange(){
      this.dialog_change = false;
      this.response_form.question = "Yes";
    },


    addMore(){
      this.others.push({ id: null, other: null })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.other){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.other}</strong> ?`;
      }
      else{
        this.others.splice(index, 1);
      }
    },

    removeConfirmed(){
      this.others.splice(this.selected_index, 1);
      this.confirmation_dialog.show = false;
    },

    formatResponse(value, others){
      try {
        this.response_form.question = value.find((val) => val.question_id == 15).answer;
      } catch (error) {
        console.log(error);
      }

      try {
        if(others.length > 0){
          this.others = [];
          others.forEach(other => {
            this.others.push({
              id: other.id,
              other: other.answer
            });
          });
        } 
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_9(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_9')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_9(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_1_9', { response_form: this.response_form, others: this.others })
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

</style>