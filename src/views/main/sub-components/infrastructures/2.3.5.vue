<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.6 Special Solutions and Other Services
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-text>
        <v-simple-table>
          <template v-slot:default>
            <thead>
              <tr>
                <th class="text-left">
                  SPECIAL SOLUTIONS PACKAGE
                </th>
                <th class="text-left">
                  USE
                </th>
                <th class="text-left">
                  LICENSES / RENEWAL / SUBSCRIPTION COST PER DBMS PER YEAR
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
              v-for="(item, index) in response_form" :key="index+item.package"
              >
                <td class="text-left pa-2">
                  {{ item.package }}
                </td>
                <td>
                  <!-- v-model="item.use" -->
                  <v-combobox
                    chips
                    v-model="item.use"
                    multiple
                    :items="combobox_items"
                    solo
                    hide-details="auto"
                    hint="In case the desired value is not present in the list, simply input the value and press the enter key."
                    persistent-hint
                  >

                  </v-combobox>
                </td>
                <td class="text-center text-align-center pa-2">
                  <v-text-field
                    v-model="item.other_data"
                    prepend-inner-icon="mdi-currency-php"
                    @keypress="numbersOnly"
                    solo
                    hide-details="auto"
                    label=""
                    value=""
                  ></v-text-field>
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
                    v-model="item.package"
                    outlined
                    dense
                    label="Please specify"
                    hide-details="auto"
                  ></v-text-field>
                </td>
                <td>
                  <v-combobox
                    chips
                    multiple
                    v-model="item.use"
                    :items="combobox_items"
                    solo
                    hide-details="auto"
                    hint="In case the desired value is not present in the list, simply input the value and press the enter key."
                    persistent-hint
                  >

                  </v-combobox>
                </td>
                <td class="text-center text-align-center pa-2">
                  <div class="d-flex align-center">
                    <v-text-field
                      @keypress="numbersOnly"
                      prepend-inner-icon="mdi-currency-php"
                      v-model="item.other_data"
                      solo
                      hide-details="auto"
                    ></v-text-field>
                    <template v-if="index > 0 || others.length > 1">
                        <v-btn :disabled="isClosed" small fab color="error" class="ml-2 shrink" @click="remove(index, item)"><v-icon>mdi-delete</v-icon></v-btn>
                      </template>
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
  name: 'Question_2.2.7',

  data() {
    return {
      column: null,
      title: '2.2.7 Special Solutions and Other Services',
      q: 'q_12',
      overlay: false,

      response_form: [
        {
          package: 'Geographic Information System',
          use: [],
          other_data: ''
        },
        {
          package: 'Automated Biometric Identification System',
          use: [],
          other_data: ''
        },
        {
          package: 'Cloud Computing',
          use: [],
          other_data: ''
        },
        {
          package: 'CCTV System',
          use: [],
          other_data: ''
        }
      ],

      combobox_items: [
                      'Citizen Frontline Services',
                      'Ease of Doing Business',
                      'Leadership and Governance',
                      'Teaching and Learning',
                      'Research Commons',
                      'Institutional Support Systems',
                      'Sustainability and Resiliency of Operations',
                      'iGov and ICT Infrastructure',
                      ],

      others: [
        {
          id: '',
          package: '',
          use: [],
          other_data: ''
        }
      ],

      is_processing: false,
      dialog_validation: false,
      selected_item: null,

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

  beforeDestroy() {
    EventBus.$off('validateForm');
  },


  mounted() {
    this.setNavigationButtons();
    this.getResponse_2();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_4', next: '/client/survey/form/section_2/2_3_6', section: 2 })
    },


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {        
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_2(true)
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


    numbersOnly(evt) {
      const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'];
      const keyPressed = evt.key;
      if (!keysAllowed.includes(keyPressed)) {
          evt.preventDefault();
      } else {
          return true;
      }
    },


    addMore(){
      this.others.push(
        {
          id: '',
          package: '',
          use: '',
          other_data: ''
        })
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


    showDeleteConfirmation(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'remove_item_from_others';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong>${ this.selected_item.package }</strong>?`;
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
        this.$store.dispatch('removeItemFromOthersInResponse_2', { id: this.selected_item.id })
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


    formatResponse(value){
      try {
        let response = value.find((val) => val.question_id == 133);
        

        if(response.special_solution_and_services){
          response.special_solution_and_services.forEach(element => {
            let value = this.response_form.find((val) => val.package == element.package);
            if(value){
              this.response_form[this.response_form.indexOf(value)].package = element.package;
              this.response_form[this.response_form.indexOf(value)].use = element.uses.map((val) => val.use);
              this.response_form[this.response_form.indexOf(value)].other_data = element.other_data;
            }
          });
        }
      } catch (error) {
        console.log(error);
      }

      try {
        let response = value.find((val) => val.question_id == 133);

        if(response.special_solution_and_services){
          let others = response.special_solution_and_services.filter((value) => value.others == 1);

  
          if(others.length > 0){
            others = others.map((value) => {
              return {
                id: value.id,
                package: value.package,
                use: value.uses.map((val) => val.use),
                other_data: value.other_data
              }
            });
  
            this.others = others;
          } 
        }

      } catch (error) {
        console.log(error)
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