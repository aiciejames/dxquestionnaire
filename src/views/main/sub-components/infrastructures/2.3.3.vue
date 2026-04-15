<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.5 Interoperability of Platforms - Software, Application Systems, Information Systems and Databases
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <v-card-text>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">
                    NAME OF SYSTEM (Please list down the name/s of your information system/s)
                  </th>
                  <th class="text-left">
                    Own Intellectual Property, Y or N?
                  </th>
                  <th class="text-left">
                    Data Storage
                  </th>
                  <th class="text-left">
                    DEVELOPMENT PLATFORM (ex. LAMP, .NET, Java)
                  </th>
                  <th class="text-left">
                    WORKING ENVIRONMENT
                  </th>
                  <th class="text-left">
                    LICENSES / RENEWAL / SUBSCRIPTION COST PER SYSTEM PER YEAR
                  </th>
                  <th class="text-left" colspan="2">
                    <div class="d-flex align-center">
                      <span class="flex-grow-1">
                        USE
                      </span>
                      <v-btn class="ml-2" @click="addMore()" color="success">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                    v-for="(item, index) in response_form"
                    :key="index"
                  >
                  <td class="text-center text-align-center pa-2">
                    <v-text-field
                      v-model="item.system"
                      solo
                      hide-details="auto"
                      label=""
                      value=""
                    ></v-text-field>
                  </td>
                  <td class="pa-2">
                    <v-radio-group
                      v-model="item.intellectual"
                      row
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
                  </td>
                  <td>
                    <v-autocomplete
                      v-model="item.data_storage"
                      :items="['Running on-premise', 'Running on cloud']"
                      solo
                      hide-details="auto"
                    >

                    </v-autocomplete>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <v-text-field
                      v-model="item.development_platform"
                      solo
                      hide-details="auto"
                      label=""
                      value=""
                    ></v-text-field>
                  </td>
                  <td>
                    <v-autocomplete
                      v-model="item.working_environment"
                      :items="['Stand Alone', 'Client-Server', 'Web-based']"
                      solo
                      hide-details="auto"
                    >

                    </v-autocomplete>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <v-text-field
                      @keypress="numbersOnly"
                      prepend-inner-icon="mdi-currency-php"
                      v-model="item.other_data"
                      solo
                      hide-details="auto"
                      label=""
                      value=""
                    ></v-text-field>
                  </td>
                  <td colspan="2">
                    <div class="d-flex align-center">
                      <v-col class="grow pa-0">
                        <div class="d-md-flex justify-center align-center">
                          <v-combobox
                            chips
                            multiple
                            v-model="item.use"
                            :items="combobox_items"
                            solo
                            hide-details="auto"
                          >
                          </v-combobox>
                        </div>
                      </v-col>
                      <v-col class="shrink pa-0">
                        <template v-if="index > 0 || response_form.length > 1">
                          <v-btn small fab color="error" class="ml-2 shrink" @click="remove(index, item)"><v-icon>mdi-delete</v-icon></v-btn>
                        </template>
                      </v-col>
                    </div>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-card-text>
        <v-alert
          border="left"
          color="green lighten-1"
          dark
        >
          <strong>SAMPLE SYSTEMS</strong>: <br>
          Payroll System, 201 File Information and Promotion System, Vehicle Monitoring System, Document Tracking System, Attendance and Leave Monitoring System, Financial Management Information System, Inventory System, Records Management System, Others, please specify.
        </v-alert>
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
  name: 'Question_2.5.1',

  data() {
    return {
      column: null,
      is_processing: false,
      combobox_items: [
                        'Citizen Frontline Service',
                        'Ease of Doing Business',
                        'Leadership and Governance',
                        'Teaching and Learning',
                        'Research Commons',
                        'Institutional Support Systems',
                        'Sustainability and Resiliency of Operations',
                        'iGov and ICT Infrastructure',
                        ],
      response_form: [
      {
        id: '',
        system: '',
        intellectual: '',
        data_storage: '',
        development_platform: '',
        working_environment: '',
        other_data: '',
        use: [],
      }
      ],
      title: '2.5.1 Information Systems with Interoperability functions',
      q: 'q_10',
      overlay: false,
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
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_2', next: '/client/survey/form/section_2/2_3_4', section: 2 })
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
      this.response_form.push({
        id: '',
        system: '',
        Intellectual: '',
        data_storage: '',
        development_platform: '',
        working_environment: '',
        other_data: '',
        use: ''
      })
    },

    remove(index, item){
      this.selected_item = item;
      if(item.id && item.id != ''){
        this.showDeleteConfirmation();
      }
      else{
        this.response_form.splice(index, 1);
      }
    },


    showDeleteConfirmation(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'remove_system';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong>${ this.selected_item.system }</strong>?`;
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
      if(this.confirmation_dialog.action == 'remove_system'){
        this.is_processing = true;
        this.$store.dispatch('removeInformationSystemInResponse_2', { id: this.selected_item.id })
        .then((response) => {
          this.is_processing = false;
          this.resetConfirmationDialog();
          this.response_form.splice(this.response_form.indexOf(this.selected_item), 1);
        })
        .catch((error) => {
          this.is_processing = false;
          EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while removing data! Please try again later`});
        })
      }

    },


    formatResponse(values){
      try {
        let value = values.find((val) => val.question_id == 131);
        if(value.information_systems.length){
          this.response_form = value.information_systems.map((val) => {
            return {
              id: val.id,
              system: val.system,
              intellectual: val.intellectual,
              data_storage: val.data_storage,
              development_platform: val.development_platform,
              working_environment: val.working_environment,
              other_data: val.other_data,
              use: val.uses.map((value) => value.use),
            }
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