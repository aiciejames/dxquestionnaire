<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.3 Network Infrastructures
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-row>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have a Local Area Network (LAN) ?
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 1" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value"
              column
              hide-details="auto"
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
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have an Intranet ? 
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to this question 2" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value_2"
              column
              hide-details="auto"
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
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              If yes, does your institution have a Virtual Private Network (VPN) ?
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 3" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value_3"
              column
              hide-details="auto"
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
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have a Wide Area Network (WAN) ?
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 4" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value_4"
              column
              hide-details="auto"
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
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have a Private Automatic Branch Exchange (PABX or PBX) ? 
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 5" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value_5.value"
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

            <v-card class="ml-8" v-if="response_form.value_5.value && response_form.value_5.value == 'Yes'" flat>
              <p class="subtitle-1">
                If yes, what is the PBX set up ? 
              </p>
              <v-checkbox
                v-model="response_form.value_5.selected"
                label="Private"
                value="Private"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="response_form.value_5.selected"
                label="Hosted"
                value="Hosted"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="response_form.value_5.selected"
                label="VoIP"
                value="VoIP"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="response_form.value_5.selected"
                label="PBX or IP-PBX"
                value="PBX or IP-PBX"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="response_form.value_5.selected"
                label="Hosted IP"
                value="Hosted IP"
                hide-details
              ></v-checkbox>
            </v-card>            
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Is your institution connected to the Internet ?
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 6" rules="required">
            <v-radio-group
              :error-messages="errors"
              v-model="response_form.value_6.value"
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
            <v-card class="ml-8" elevation="1" v-if="response_form.value_6.value && response_form.value_6.value == 'Yes'">
              <v-card-text>
                <p class="subtitle-1">
                  What is/are your institution’s mode/s of access to the Internet ? (Check all items that are applicable)
                </p>
                <v-checkbox
                  v-model="response_form.value_6.selected"
                    label="Dial-up"
                    value="Dial-up"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="Leased line"
                    value="Leased line"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="WiFi"
                    value="WiFi"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="DSL"
                    value="DSL"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="Mobile phone"
                    value="Mobile phone"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="ISDN"
                    value="ISDN"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="Satellite"
                    value="Satellite"
                    hide-details
                  ></v-checkbox>
                  <v-checkbox
                    v-model="response_form.value_6.selected"
                    label="Others"
                    value="Others"
                    hide-details
                  ></v-checkbox>

                  <v-card-text class="pl-8" v-if="response_form.value_6.selected.includes('Others')">
                    <div class="d-flex align-center mt-2"
                    v-for="(other, index) in response_form.value_6.others"
                        :key="index"
                    >
                      <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value_6.selected.includes('Others') ? 'required' : ''" class="w-100">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.mode"
                        hide-details="auto"
                        outlined
                        dense
                        label="Please specify"
                      >
        
                      </v-text-field>
                      </ValidationProvider>
                      <template v-if="index > 0 || response_form.value_6.others.length > 1">
                        <v-btn color="error" class="ml-2" @click="remove(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                      </template>
                      <template v-if="index == response_form.value_6.others.length - 1">
                        <v-btn color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                      </template>
                    </div>
                  </v-card-text>
              </v-card-text>
            </v-card>
           
            <v-card class="ml-8 mt-5" elevation="1" v-if="response_form.value_6.value && response_form.value_6.value == 'Yes'">
              <v-card-text>
                <p class="subtitle-1">
                  Which of the following Internet Service Provider(s) your institution has subscribed? If more than one, which is the primary and which is the secondary provider ? 
                </p>


                <v-card>
                  <v-card-text>
                    <v-simple-table>
                      <template v-slot:default>
                        <thead>
                          <tr>
                            <th class="text-left">
                              
                            </th>
                            <th class="text-center">
                              Primary
                            </th>
                            <th class="text-center">
                              Secondary
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                          v-for="(item, index) in response_form.value_6.isps"
                          :key="index"
                          >
                            <td>
                              <span class="font-weight-bold primary--text mr-2">{{ item.isp  }}</span>
                            </td>
                            <td class="text-center">
                              <div class="d-flex align-center justify-center">
                                <v-checkbox
                                  label=""
                                  value="Primary"
                                  v-model="item.value"
                                ></v-checkbox>
                              </div>
                            </td>
                            <td class="text-center">
                              <div class="d-flex align-center justify-center">
                                <v-checkbox
                                  label=""
                                  value="Secondary"
                                  v-model="item.value"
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
                                    <v-btn @click="addMoreInternetProvider()" color="success" class="mr-4">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                                  </v-col>
                                </v-row>
                              </v-alert>
                            </td>
                          </tr>
                          <tr
                            v-for="(item, index) in response_form.value_6.other_isps"
                            :key="index + Math.random"
                          >
                            <td class="text-center text-align-center pa-2">
                              <v-text-field
                                outlined
                                dense
                                label="Please specify"
                                hide-details
                                v-model="item.isp"
                              ></v-text-field>
                            </td>
                            <td class="text-center">
                              <div class="d-flex align-center justify-center">
                                <v-checkbox
                                  label=""
                                  value="Primary"
                                  v-model="item.value"
                                ></v-checkbox>
                              </div>
                            </td>
                            <td class="text-center text-align-center pa-2">
                              <div class="d-flex align-center">
                                <v-col class="grow pa-0">
                                  <div class="d-flex align-center justify-center">
                                    <v-checkbox
                                      label=""
                                      class="float-right"
                                      value="Secondary"
                                      v-model="item.value"
                                    ></v-checkbox>
                                  </div>
                                </v-col>
                                <v-col class="shrink pa-0">
                                  <template v-if="index > 0 || response_form.value_6.other_isps > 1">
                                    <v-btn small fab color="error" class="ml-2 shrink" @click="removeInternetProvider(index)"><v-icon>mdi-delete</v-icon></v-btn>
                                  </template>
                                </v-col>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </template>
                    </v-simple-table>
                  </v-card-text>
                </v-card>

              </v-card-text>
            </v-card>

            <v-card class="ml-8 mt-5" elevation="1" v-if="response_form.value_6.value && response_form.value_6.value == 'Yes'">
              <v-card-text>
                <p class="subtitle-1">
                  What is the combined internet bandwidth (voice and data) ?
                </p>
                <v-col class="pa-0" cols="12" md="6" lg="6">
                  <ValidationProvider v-slot="{ errors }" name="Combined internet bandwidth" :rules="response_form.value_6.value && response_form.value_6.value == 'Yes' ? 'required' : ''" class="w-100">
                  <v-text-field
                    :error-messages="errors"
                    v-model="response_form.value_6.combined_bandwidth"
                    outlined
                    hide-details="auto"
                  ></v-text-field>
                  </ValidationProvider>
                </v-col>
              </v-card-text>
            </v-card>

            <v-card class="ml-8 mt-5" elevation="1" v-if="response_form.value_6.value && response_form.value_6.value == 'Yes'">
              <v-card-text>
                <p class="subtitle-1">
                  How many employees have access to the Internet in your institution ?
                </p>
                <v-col class="pa-0" cols="12" md="6" lg="6">
                  <ValidationProvider v-slot="{ errors }" name="Total number of employees" :rules="response_form.value_6.value && response_form.value_6.value == 'Yes' ? 'required' : ''" class="w-100">
                  <v-text-field
                    :error-messages="errors"
                    v-model="response_form.value_6.employees_num"
                    outlined
                    hide-details="auto"
                  ></v-text-field>
                  </ValidationProvider>
                </v-col>
              </v-card-text>
            </v-card>

          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              How many employees have their own official e-mail address (e.g. xxxx@yyyy.edu.ph) ? 
            </p>
            <v-col class="pa-0" cols="12" md="6" lg="6">
              <ValidationProvider v-slot="{ errors }" name="Answer to question 7" rules="required">
              <v-text-field
                @keypress="numbersOnly"
                :error-messages="errors"
                v-model="response_form.value_7"
                outlined
                hide-details="auto"
              ></v-text-field>
              </ValidationProvider>
            </v-col>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12" md="12" lg="12">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1">
              Does your institution have a website ? 
            </p>
            <ValidationProvider v-slot="{ errors }" name="Answer to question 8" rules="required">
            <v-radio-group
              :error-messages="errors"
              column
              v-model="response_form.value_8"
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
            <v-card class="ml-4 pt-0" v-if="response_form.value_8 && response_form.value_8 == 'Yes'" flat>
              <v-card-text class="pt-0">
                <p class="subtitle-1">
                  If YES, what is the URL of your institution’s website ?
                </p>
                <v-col class="pa-0" cols="12" md="6" lg="6">
                  <ValidationProvider v-slot="{ errors }" name="Institution's website" :rules="response_form.value_8 && response_form.value_8 == 'Yes' ? 'required' : ''">
                  <v-text-field
                    :error-messages="errors"
                    v-model="response_form.value_9"
                    outlined
                    hide-details="auto"
                  ></v-text-field>
                  </ValidationProvider>
                </v-col>
              </v-card-text>
            </v-card>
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
          <v-btn color="primary" @click="cancelChanges()" text>Cancel</v-btn>
          <v-btn color="primary" @click="changesConfirmed()">Yes</v-btn>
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
  name: 'Question_2.2.4',

  data() {
    return {
      overlay: false,
      q: 'q_8',

      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        value_4: null,
        value_5: {
          value: null,
          selected: []
        },
        value_6: {
          value: null,
          selected: [],
          others: [{
            id: '',
            mode: null,
          }],
          isps: [
            {
              isp: 'Globe',
              value: null,
            },
            {
              isp: 'Smart',
              value: null,
            },
            {
              isp: 'DITO',
              value: null,
            },
            {
              isp: 'PLDT',
              value: null,
            },
            {
              isp: 'DCTech',
              value: null,
            },
          ],
          other_isps: [
            {
              id: '',
              isp: '',
              value: null,
            }
          ],
          combined_bandwidth: null,
          employees_num: null,
        },
        value_7: null,
        value_8: null,
        value_9: null,
      },

      default_value_6: {
        value: null,
        selected: [],
        others: [{
          id: '',
          mode: null,
        }],
        isps: [
          {
            isp: 'Globe',
            value: null,
          },
          {
            isp: 'Smart',
            value: null,
          },
          {
            isp: 'DITO',
            value: null,
          },
          {
            isp: 'PLDT',
            value: null,
          },
          {
            isp: 'DCTech',
            value: null,
          },
        ],
        other_isps: [
          {
            id: '',
            isp: '',
            value: null,
          }
        ],
        combined_bandwidth: null,
        employees_num: null,
      },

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
      current_answer: null,
      dialog_validation: false,
    };
  },


  computed: {
    pbx() {
      return this.response_form.value_5.value;
    },

    hasWebsite(){
      return this.response_form.value_8;
    },
  
    hasInternet(){
      return this.response_form.value_6.value;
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
    pbx(newValue) {
      if(newValue == 'No' && this.response_form.value_5.selected.length > 0){
        this.confirmation_dialog.action = 'change_pbx';
        this.current_answer = newValue;
        this.showChangeConfirmation();
      }
    },

    hasWebsite(newValue){
      if(newValue == 'No' && this.response_form.value_9 && this.response_form.value_9 != ''){
       this.confirmation_dialog.action = 'change_has_website';
       this.current_answer = newValue;
       this.showChangeConfirmation();
      }
    },

    hasInternet(newValue){
      if(newValue == 'No' && (this.response_form.value_6.selected.length > 0 || (this.response_form.value_6.combined_bandwidth && this.response_form.value_6.combined_bandwidth != '')
        || (this.response_form.value_6.employees_num && this.response_form.value_6.employees_num != ''))
        ){
       this.confirmation_dialog.action = 'change_has_internet';
       this.current_answer = newValue;
       this.showChangeConfirmation();
      }
    }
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
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_2_4', next: '/client/survey/form/section_2/2_3_2', section: 2 })
    },


    numbersOnly(evt) {
      const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      const keyPressed = evt.key;
      if (!keysAllowed.includes(keyPressed)) {
        evt.preventDefault();
      } else {
        return true;
      }
    },


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {        
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       let message = null;
        //       let has_lacking = false;

        //       message = 'Input(s) may be required of the following item(s):<br> <ul>';
              
        //       if(this.response_form.value_5.value == 'Yes' && this.response_form.value_5.selected.length == 0){
        //         has_lacking = true;
        //         message += '<li>What is the PBX set up ?</li>';
        //       }

        //       if(this.response_form.value_6.value == 'Yes'){
        //         if(this.response_form.value_6.selected.length == 0){
        //           has_lacking = true;
        //           message += '<li>What is/are your institution’s mode/s of access to the Internet ?</li>';
        //         }

        //         let has_isps = false;
        //         this.response_form.value_6.isps.forEach(element => {
        //           if(element.value){
        //             has_isps = true;
        //           }   
        //         });

        //         if(!has_isps){
        //           message += '<li>Internet Service Provider(s) your institution has subscribed</li>';
        //           has_lacking = true;
        //         }
        //       }

        //       message += '</ul>';
        //       this.confirmation_dialog.title = 'Input(s) required'
        //       this.confirmation_dialog.color = 'red';
        //       this.confirmation_dialog.message = `${message}`;

        //       if(!has_lacking){
        //         this.saveReponse_2()
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //       else{
        //         this.dialog_validation = true;
        //       }
        //     }
        //     else{
        //       EventBus.$emit('showAlert', { status: true, type: 'error', message: `One or more fields have an error. Please check and try again.`});
        //     }
        //   })

        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },


    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `You are about to change your response into <strong>"${this.current_answer}"</strong>. This will remove your previous inputs to this item. Do you want to proceed?`;
    },


    cancelChanges(){
      if(this.confirmation_dialog.action == 'change_pbx'){
        this.confirmation_dialog.show = false;
        this.response_form.value_5.value = 'Yes';
      }
      else if(this.confirmation_dialog.action == 'change_has_website'){
        this.confirmation_dialog.show = false;
        this.response_form.value_8 = 'Yes';
      }
      else if(this.confirmation_dialog.action == 'change_has_internet'){
        this.confirmation_dialog.show = false;
        this.response_form.value_6.value = 'Yes';
      }
    },

    changesConfirmed(){
      if(this.confirmation_dialog.action == 'change_pbx'){
        this.confirmation_dialog.show = false;
        this.response_form.value_5.selected = [];
      }

      else if(this.confirmation_dialog.action == 'change_has_website'){
        this.confirmation_dialog.show  = false;
        this.response_form.value_9 = '';
      }

      else if(this.confirmation_dialog.action == 'change_has_internet'){
        this.confirmation_dialog.show  = false;
        this.default_value_6.value = this.response_form.value_6.value;
        this.response_form.value_6 = Object.assign({}, this.default_value_6);
      }

    },

    addMore(){
      this.response_form.value_6.others.push({ 
        id: '',
        mode: null,
       })
    },

    remove(index){
      this.response_form.value_6.others.splice(index, 1);
    },

    addMoreInternetProvider(){
      this.response_form.value_6.other_isps.push({ 
          id: '',
          isp: '',
          value: null,
       })
    },

    removeInternetProvider(index){
      this.response_form.value_6.other_isps.splice(index, 1);
    },


    formatResponse(values){
      try {
        let others = [];
        let other_isps = [];
        let value = values.find((val) => val.question_id == 112);

        if(value){
          this.response_form.value = value.answer;
        }

        value = values.find((val) => val.question_id == 113);
        if(value){
          this.response_form.value_2 = value.answer;
        }

        value = values.find((val) => val.question_id == 114);
        if(value){
          this.response_form.value_3 = value.answer;
        }

        value = values.find((val) => val.question_id == 115);
        if(value){
          this.response_form.value_4 = value.answer;
        }

        value = values.find((val) => val.question_id == 116);
        if(value){
          this.response_form.value_5.value = value.answer;
        }

        let selected = values.filter((val) => val.question_id == 117);
        if(selected.length > 0){

          this.response_form.value_5.selected = selected.map((val) => { return val.answer });
        }

        value = values.find((val) => val.question_id == 118);
        if(value){
          this.response_form.value_6.value = value.answer;
        }

        selected = values.filter((val) => val.question_id == 119);

        if(selected.length > 0){
          this.response_form.value_6.selected = selected.map((val) => { return val.answer });
        }

        others = selected.find((val) => val.answer == 'Others');
        if(others){
          if(others.others.length > 0){
            this.response_form.value_6.others = others.others.map((val) => { return { id: val.id, mode: val.other } });
          }
        }

        value = values.find((val) => val.question_id == 120);
        if(value){
          if(value.internet_service_providers.length > 0){
            other_isps = value.internet_service_providers.filter((val) => val.others == 1);
            value.internet_service_providers.forEach(element => {
                let item = this.response_form.value_6.isps.find((val) => val.isp == element.isp);
                if(item){
                  this.response_form.value_6.isps[this.response_form.value_6.isps.indexOf(item)].value = element.status;
                }
            });

            if(other_isps.length > 0){
              this.response_form.value_6.other_isps = other_isps.map((val) => { return { id: val.id, isp: val.isp, value: val.status } })
            }
          }
        }

        value = values.find((val) => val.question_id == 121);
        if(value){
          this.response_form.value_6.combined_bandwidth = value.answer;
        }

        value = values.find((val) => val.question_id == 122);
        if(value){
          this.response_form.value_6.employees_num = value.answer;
        }

        value = values.find((val) => val.question_id == 123);
        if(value){
          this.response_form.value_7 = value.answer;
        }

        value = values.find((val) => val.question_id == 124);
        if(value){
          this.response_form.value_8 = value.answer;
        }

        value = values.find((val) => val.question_id == 125);
        if(value){
          this.response_form.value_9 = value.answer;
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