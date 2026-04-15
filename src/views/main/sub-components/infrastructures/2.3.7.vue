<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.8 Security, Disaster Recovery and Back-up
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-title>
        2.8.1 Does your institution have a protection scheme  for your ICT resources?
      </v-card-title>
      <v-card-text class="pb-0">
        <ValidationProvider v-slot="{ errors }" name="Response to this item" rules="required" class="w-100">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value"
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

      <v-card elevation="1" class="ml-8" v-if="response_form.value && response_form.value == 'Yes'">
        <v-card-text>
          <p class="subtitle-1">
            If YES, what is/are the measure/s being used by your institution? (Check all applicable)
          </p>
          <v-checkbox
            v-model="response_form.selected"
            label="Security Policy / Guidelines"
            value="Security Policy / Guidelines"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Disaster Recovery Plan"
            value="Disaster Recovery Plan"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Back-up power unit (e.g. UPS, Generator)"
            value="Back-up power unit (e.g. UPS, Generator)"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Digital signatures"
            value="Digital signatures"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Encryption"
            value="Encryption"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Off-site back-up"
            value="Off-site back-up"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Hardware firewall"
            value="Hardware firewall"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Physically restricted access to critical ICT equipment"
            value="Physically restricted access to critical ICT equipment"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Software firewall"
            value="Software firewall"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Secure servers"
            value="Secure servers"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Subscription to a security service (e.g. anti- virus software, intrusion alert)"
            value="Subscription to a security service (e.g. anti- virus software, intrusion alert)"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Storage of back-up media in localities other than the operating environment"
            value="Storage of back-up media in localities other than the operating environment"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Regular ICT security training of employees"
            value="Regular ICT security training of employees"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Oursourced to Managed Service Provider(s)"
            value="Oursourced to Managed Service Provider(s)"
            hide-details
          ></v-checkbox>
          <v-checkbox
            v-model="response_form.selected"
            label="Others"
            value="Others"
            hide-details
          ></v-checkbox>
          <v-card-text class="pl-8" v-if="response_form.selected.includes('Others')">
            <div class="d-flex align-center mt-2"
            v-for="(other, index) in others"
                :key="index"
            >
            <ValidationProvider v-slot="{ errors }" :name="`Other field ${index+1}`" :rules="response_form.selected.includes('Others') ? 'required' : ''" class="w-100">
              <v-text-field
                :error-messages="errors"
                v-model="other.other"
                hide-details="auto"
                outlined
                dense
                label="Please specify"
              >
              </v-text-field>
            </ValidationProvider>
              <template v-if="index > 0 || others.length > 1">
                <v-btn :disabled="isClosed" color="error" class="ml-2" @click="remove(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
              </template>
              <template v-if="index == others.length - 1">
                <v-btn :disabled="isClosed" color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
              </template>
            </div>
          </v-card-text>

        </v-card-text>
      </v-card>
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
  name: 'Question_2.2.9',

  data() {
    return {
      overlay: false,
      q: 'q_14',

      response_form: {
        value: '',
        selected: [],
      },

      others: [
        {
          id: '',
          other: ''
        }
      ],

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
  },

  computed: {
    isOtherSelected() {
      return this.response_form.selected.includes("Others");
    },
  
    itemResponse(){
      return this.response_form.value;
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
    isOtherSelected: {
      deep: true,
      handler(val) {
        if(!val){
          if(this.others[0].other && this.others[0].other != ''){
            this.to_be_changed = 'others';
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

    itemResponse(newValue){
      if(newValue == 'No' && this.response_form.selected.length > 0){
        this.to_be_changed = 'item_response';
        this.showChangeConfirmation();
      }
    }
  },

  mounted() {
    this.setNavigationButtons();
    this.getResponse_2();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_6', next: '/client/survey/form/section_2/2_3_8', section: 2 })
    },

    addMore(){
      this.others.push({ id: '', other: ''})
    },

    remove(index, item){
      this.selected_item = item;
      if(item.id && item.id != ''){
        this.showDeleteConfirmation();
      }
      else{
        this.others.splice(index, 1);
      }
    },


    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.dialog_change = true;
      this.confirmation_dialog.color = 'red';

      if(this.to_be_changed == 'others'){
        this.confirmation_dialog.message = `You are about to unselect "Others" from the list. Your prior inputs pertaining to this field will be deleted. Do you want to proceed?`;
      }
      else if(this.to_be_changed == 'item_response'){
        this.confirmation_dialog.message = `You are about to change your response to "No". Your prior inputs pertaining to "Yes" answer will be deleted. Do you want to proceed?`;
      }

    },

    changeConfirmed(){
      if(this.to_be_changed == 'others'){
        this.others = [
                        {
                          other: null,
                          id: null,
                        }
                    ];

      }
      else if(this.to_be_changed == 'item_response'){
        this.response_form.selected = [];
      }

      this.dialog_change = false;
    },


    cancelChange(){
      if(this.to_be_changed == 'others'){
        setTimeout(() => {
          this.response_form.selected.push("Others");
        }, 200);
      }
      else if(this.to_be_changed == 'item_response'){
        this.response_form.value = 'Yes';
      }

      this.dialog_change = false;

    },



    showDeleteConfirmation(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'remove_item_from_others';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong>${ this.selected_item.other }</strong> ?`;
    },

    resetConfirmationDialog(){
      this.confirmation_dialog.icon = 'mdi-alert-circle';
      this.confirmation_dialog.show = false;
      this.confirmation_dialog.message = '';
      this.confirmation_dialog.title = 'Confirmation';
      this.confirmation_dialog.action = null;
      this.confirmation_dialog.color = 'primary';
    },

    removeConfirmed(){
      if(this.confirmation_dialog.action == 'remove_item_from_others'){
        this.is_processing = true;
        this.$store.dispatch('removeItemFromOthersInResponse_2_3_7', { id: this.selected_item.id })
        .then((response) => {
          this.is_processing = false;
          this.resetConfirmationDialog();
          this.others.splice(this.others.indexOf(this.selected_item), 1);
        })
        .catch((error) => {
          this.is_processing = false;
          EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while removing data! Please try again later`});
        })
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
      });
    },

    formIsValid(){
      if(this.response_form.value == 'Yes' && this.response_form.selected.length == 0){
        return false;
      }

      return true;
    },


    formatResponse(values, others){
      try {
        let response = values.find((val) => val.question_id == 136);
        
        if(response){
          this.response_form.value = response.answer;
        }

        let selected = values.filter((val) => val.question_id == 137);

        selected.forEach(item => {
          this.response_form.selected.push(item.answer);
        });

        let others = values.find((val) => val.answer == 'Others');
        
        if(others.others && others.others.length > 0){
          this.others = [];
          others.others.forEach(other => {
            this.others.push({
              id: other.id,
              other: other.other
            });
          });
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
        this.$store.dispatch('saveReponse_2', { response: this.response_form, others: this.others, q: this.q})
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