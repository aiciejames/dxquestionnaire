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
                    NAME OF DATABASE
                  </th>
                  <th class="text-left">
                    DATABASE MANAGEMENT SYSTEM (DBMS) USED 
                  </th>
                  <th class="text-left">
                    LICENSES / RENEWAL / SUBSCRIPTION COST PER DBMS PER YEAR
                  </th>
                  <th class="text-center" colspan="2">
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
                  <td class="text-center text-align-center pa-2" style="min-width: 200px;">
                    <v-text-field
                      v-model="item.database"
                      solo
                      hide-details="auto"
                      label="Name of database"
                    ></v-text-field>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <v-combobox
                      chips
                      :item-value="item.dbms"
                      v-model="item.dbms"
                      :items="databases"
                      label="Select DBMS"
                      solo
                      hide-details="auto"
                      hint="In case the desired value is not present in the list, simply input the value and press the enter key."
                      persistent-hint
                    ></v-combobox>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <v-text-field
                      @keypress="numbersOnly"
                      prepend-inner-icon="mdi-currency-php"
                      v-model="item.other_data"
                      solo
                      hide-details="auto"
                    ></v-text-field>
                  </td>
                  <div class="d-flex align-center">
                    <v-col class="grow">
                      <div class="d-md-flex justify-center align-center">
                        <v-combobox
                          v-model="item.use"
                          multiple
                          :items="combobox_items"
                          solo
                          hide-details="auto"
                          hint="In case the desired value is not present in the list, simply input the value and press the enter key."
                          persistent-hint
                          chips
                        >
                        </v-combobox>
                      </div>
                    </v-col>
                    <v-col class="shrink">
                      <template v-if="index > 0 || response_form.length > 1">
                        <v-btn :disabled="isClosed" small fab color="error" class="ml-2 shrink" @click="remove(index, item)"><v-icon>mdi-delete</v-icon></v-btn>
                      </template>
                    </v-col>
                  </div>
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
          <strong>EXAMPLES OF DBMS</strong>: <br>
          MS Excel, MS Access, MS SQL Server, MySQL, IBM’s DB2, Oracle SQL, Sybase SQL, Informix, FoxPro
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
  name: 'Question_2.5.2',

  data() {
    return {
      column: null,
      title: '2.5.2 Databases  (please include only existing databases)',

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
      databases: [
        "MS Excel",
        "MS Access",
        "MS SQL Server",
        "MySQL",
        "IBM’s DB2",
        "Oracle SQL",
        "Sybase SQL",
        "Informix",
        "FoxPro"
      ],

      response_form: [
        {
          id: '',
          database: '',
          dbms: '',
          other_data: '',
          use: []
        }
      ],
      q: 'q_11',
      overlay: false,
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
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_3', next: '/client/survey/form/section_2/2_3_5', section: 2 })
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
      this.response_form.push(
        {
          id: '',
          database: '',
          dbms: '',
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
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong>${ this.selected_item.database }</strong>?`;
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
        this.$store.dispatch('removeDatabaseInResponse_2', { id: this.selected_item.id })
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
        let value = values.find((val) => val.question_id == 132);
        if(value.databases.length){
          this.response_form = value.databases.map((val) => {
            return {
              id: val.id,
              database: val.database,
              dbms: val.dbms,
              other_data: val.other_data,
              use: val.uses.map((val) => val.use),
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