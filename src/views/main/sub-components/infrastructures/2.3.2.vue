<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.4 Data Archiving
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-row>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have a data archiving system? 
            </p>
            <ValidationProvider v-slot="{ errors }" name="Response to this question" rules="required" class="w-100">
            <v-radio-group
              :error-messages="errors"
              column
              v-model="response_form.value"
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
            <v-card v-if="response_form.value && response_form.value == 'Yes'" elevation="1">
              <v-card-text>
                <p class="subtitle-1">
                  If yes, what type of data archiving system does your institution use?
                </p>
                <ValidationProvider v-slot="{ errors }" name="Type of data archiving" :rules="response_form.value && response_form.value == 'Yes' ? 'required' : ''" class="w-100">
                <v-radio-group
                  :error-messages="errors"
                  v-model="response_form.value_2"
                  column
                >
                  <v-radio
                    label="Manual"
                    value="Manual"
                  ></v-radio>
                  <v-radio
                    label="Electronic"
                    value="Electronic"
                  ></v-radio>
                  <v-radio
                    label="Both/Combination"
                    value="Both/Combination"
                  ></v-radio>
                </v-radio-group>
                </ValidationProvider>
                <v-card elevation="1" v-if="response_form.value_2 && response_form.value_2 == 'Electronic'">
                  <v-card-text>
                    <p class="subtitle-1">
                      If electronic data archiving is being utilized, what is the mode?
                    </p>
                    <ValidationProvider v-slot="{ errors }" name="Mode of electronic data archiving" :rules="response_form.value_2 && response_form.value_2 == 'Electronic' ? 'required' : ''" class="w-100">
                    <v-radio-group
                      :error-messages="errors"
                      v-model="response_form.value_3"
                      column
                    >
                      <v-radio
                        label="Conventional"
                        value="Conventional"
                      ></v-radio>
                      <v-radio
                        label="Cloud"
                        value="Cloud"
                      ></v-radio>
                    </v-radio-group>
                    </ValidationProvider>
                    <v-card elevation="1" v-if="response_form.value_3 && response_form.value_3 == 'Conventional'">
                      <v-card-text>
                        <p class="subtitle-1">
                          If conventional mode, what is the medium of storage of the archived data?
                        </p>
                        <ValidationProvider v-slot="{ errors }" name="Medium of storage of the archived data" :rules="response_form.value_3 && response_form.value_3 == 'Conventional' ? 'required' : ''" class="w-100">
                        <v-radio-group
                          :error-messages="errors"
                          v-model="response_form.conventional_mode"
                          column
                        >
                          <v-radio
                            label="Optical disks (e.g. CD-Rom, DVD)"
                            value="Optical disks (e.g. CD-Rom, DVD)"
                          ></v-radio>
                          <v-radio
                            label="Hard Disk"
                            value="Hard Disk"
                          ></v-radio>
                          <v-radio
                            label="Tape"
                            value="Tape"
                          ></v-radio>
                          <v-radio
                            label="External Hard Drive"
                            value="External Hard Drive"
                          ></v-radio>
                          <v-radio
                            label="Microfiche"
                            value="Microfiche"
                          ></v-radio>
                          <v-radio
                            label="Diskette"
                            value="Diskette"
                          ></v-radio>
                          <v-radio
                            label="Others"
                            value="Others"
                            hide-details
                          ></v-radio>
                        </v-radio-group>
                        </ValidationProvider>
                        <v-card-text class="pl-8 pt-0" v-if="response_form.conventional_mode && response_form.conventional_mode == 'Others'">
                          <div class="d-flex align-center mt-2"
                          v-for="(other, index) in others"
                              :key="index"
                          >
                            <ValidationProvider v-slot="{ errors }" :name="`Other field ${index+1}`" :rules="response_form.conventional_mode && response_form.conventional_mode == 'Others' ? 'required' : ''" class="w-100">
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
                              <v-btn color="error" class="ml-2" @click="remove(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                            </template>
                            <template v-if="index == others.length - 1">
                              <v-btn color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                            </template>
                          </div>
                        </v-card-text>
                      </v-card-text>
                    </v-card>
                  </v-card-text>
                </v-card>
              </v-card-text>
            </v-card>
          </v-card-text>
        </v-card>
      </v-col>

 
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1" v-if="response_form.value && response_form.value == 'Yes'">
          <v-card-text>
            <p class="subtitle-1">
              What information is archived by your institution electronically? (Check all items that are applicable)
            </p>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Publications (Annual Report, Statistical Report, etc.)"
              value="Publications (Annual Report, Statistical Report, etc.)"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Letters, memorandum orders, communications, etc."
              value="Letters, memorandum orders, communications, etc."
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Audio-visual recordings"
              value="Audio-visual recordings"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Unprocessed/Raw Data"
              value="Unprocessed/Raw Data"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Maps"
              value="Maps"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Photographs"
              value="Photographs"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Public documents (civil registration forms, passports, land titles, etc.)"
              value="Public documents (civil registration forms, passports, land titles, etc.)"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="response_form.archived_informations"
              label="Others"
              value="Others"
              hide-details
            ></v-checkbox>
            <v-card-text class="pl-8" v-if="response_form.archived_informations.includes('Others')">
              <div class="d-flex align-center mt-2"
              v-for="(other, index) in others_2"
                  :key="index"
              >
                <ValidationProvider v-slot="{ errors }" :name="`Other field ${index+1}`" :rules="response_form.archived_informations.includes('Others') ? 'required' : ''" class="w-100">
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
                <template v-if="index > 0 || others_2.length > 1">
                  <v-btn color="error" class="ml-2" @click="remove2(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                </template>
                <template v-if="index == others_2.length - 1">
                  <v-btn color="success" class="ml-2" @click="addMore2()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                </template>
              </div>
            </v-card-text>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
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

  
  name: 'Question_2.2.4',

  data() {
    return {
      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        conventional_mode: null,
        archived_informations: [],
      },
      q: 'q_9',
      title: '2.2.4 Office Productivity / Automation Software',
      overlay: false,
      others: [
        {
          id: '',
          other: ''
        }
      ],
      others_2: [
        {
          id: '',
          other: ''
        }
      ],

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
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_3_1', next: '/client/survey/form/section_2/2_3_3', section: 2 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {        
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_2(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //       else{
        //         EventBus.$emit('showAlert', { status: true, type: 'error', message: `One or more fields have an error. Please check and try again.`});
        //       }
        //     })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please check at least one entry of the following:<br> <ul>';
        //     message += `<li>Information archived by your institution electronically.</li>`;       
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
      let items = this.response_form.archived_informations.filter((val) => val != null);

      if(this.response_form.value == 'Yes' && items.length == 0){
        return false;
      }

      return true;
    },

    addMore(){
      this.others.push({ id: '', other: '', })
    },

    remove(index){
      this.others.splice(index, 1);
    },

    addMore2(){
      this.others_2.push({ id: '', other: '', })
    },

    remove2(index){
      this.others_2.splice(index, 1);
    },

    formatResponse(values){
      try {
        let others = [];
        let other_isps = [];
        let selected = [];
        let value = values.find((val) => val.question_id == 126);

        if(value){
          this.response_form.value = value.answer;
        }

        value = values.find((val) => val.question_id == 127);
        if(value){
          this.response_form.value_2 = value.answer;
        }

        value = values.find((val) => val.question_id == 128);
        if(value){
          this.response_form.value_3 = value.answer;
        }

        value = values.find((val) => val.question_id == 129);
        if(value){
          this.response_form.conventional_mode = value.answer;
        }

        selected = values.filter((val) => val.question_id == 129);

        if(selected.length > 0){
          this.response_form.archived_informations = selected.map((val) => { return val.answer });
        }

        others = selected.find((val) => val.answer == 'Others');
        if(others){
          if(others.others.length > 0){
            this.others = others.others.map((val) => { return { id: val.id, other: val.other } });
          }
        }

        selected = values.filter((val) => val.question_id == 130);
        if(selected.length > 0){
          this.response_form.archived_informations = selected.map((val) => { return val.answer });
        }

        others = selected.find((val) => val.answer == 'Others');
        if(others){
          if(others.others.length > 0){
            this.others_2 = others.others.map((val) => { return { id: val.id, other: val.other } });
          }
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
        this.$store.dispatch('saveReponse_2', { response: this.response_form, q: this.q, others: this.others, others_2: this.others_2})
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