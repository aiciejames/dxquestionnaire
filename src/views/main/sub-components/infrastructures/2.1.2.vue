<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.1 Hardware and ICT Equipment
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1" class="mt-4">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <v-card-text>
            <v-simple-table>
              <template v-slot:default>
                <thead>
                  <tr>
                    <th rowspan="2" class="text-left">
                      TYPES
                    </th>
                    <th colspan="3" class="text-center">
                      Operations
                    </th>
                    <th rowspan="2">
                      General Administration and Support Services Support to Operations
                    </th>
                    <th rowspan="2">
                      Project-Related
                    </th>
                    <th class="text-left" rowspan="2">
                      TOTAL NUMBER OF FUNCTIONING UNITS ACQUIRED WITHIN THE LAST FIVE (5) YEARS
                    </th>
                  </tr>
                  <tr>
                    <th>
                      Employees
                    </th>
                    <th>
                      Training
                    </th>
                    <th>
                      Frontline Services
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                  v-for="(item,index) in response_form" :key="index+Math.random"
                  >
                    <td>{{ item.type }}</td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${item.type} use by employees`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.employee"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${item.type} use in training`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.training"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${item.type} use in frontline services`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.f_services"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                    </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${item.type} use in general administration and support services support to operations`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.g_administration"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${item.type} use in project related`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.project_related"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <v-text-field
                        :background-color="!correntInput(item) ? '' : (correntInput(item) == item.total ? 'green' : 'red')"
                        v-model="item.total"
                        outlined
                        :label="correntInput(item) ? correntInput(item).toString() : ''"
                        readonly
                        hide-details="auto"
                      ></v-text-field>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="8" class="text-center pa-0">
                      <v-alert color="indigo" dark class="ma-0">
                        <v-row align="center">
                          <v-col class="grow pa-0 text-left ml-2">
                            Others, please specify
                          </v-col>
                          <!-- <v-col class="shrink pa-0">
                            <v-btn @click="addMore()" color="success" class="mr-4">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                          </v-col> -->
                        </v-row>
                      </v-alert>
                    </td>
                  </tr>

                  <tr
                    v-for="(other, index) in others"
                    :key="index"
                  >
                  <td class="text-center text-align-center pa-2">
                      <v-text-field
                        v-model="other.type"
                        dense
                        hide-details="auto"
                        @keypress="numbersOnly"
                        readonly
                      ></v-text-field>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${other.type} use by employees`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.employee"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${other.type} use in trainin`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.training"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${other.type} use in frontline services`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.f_services"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${other.type} use in general administration and support services support to operations`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.g_administration"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Total number under ${other.type} use in project related`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.project_related"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <v-text-field
                          :background-color="!correntInput(other) ? '' : (correntInput(other) == other.total ? 'green' : 'red')"
                          :label="correntInput(other) ? correntInput(other).toString() : ''"
                          v-model="other.total"
                          outlined
                          hide-details
                          readonly
                        ></v-text-field>
                    </td>
                    <td class="text-center text-align-center pa-2" v-if="false">
                      <div class="d-flex align-center">
                        <v-text-field
                          v-model="other.total"
                          solo
                          hide-details
                        ></v-text-field>

                        <template v-if="index > 0 || others.length > 1">
                          <v-btn small fab color="error" class="ml-2" @click="remove(index)"><v-icon>mdi-delete</v-icon></v-btn>
                        </template>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="8" class="text-center pa-0">
                      <v-btn block @click="fillFieldsWithZeros()">Fill all blank fields with zero (0) values</v-btn>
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
  name: 'Question_2.1.1',

  data() {
    return {
      column: null,
      title: '2.1.2 Number of Computing Devices and Peripherals by Usage',

      overlay: false,

      response_form: [
        {
          computing_device_id: '',
          id: '',
          type: 'Mainframe',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        
        {
          computing_device_id: '',
          id: '',
          type: 'Servers',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Desktop PC',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Laptop/Notebook',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Mobile Phones (acquired by the institution for specific purposes)',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Tablet PC',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Multi-function printer (print, copy, scan, etc.)',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Printer only',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Digital Camera (include DSLR, if any)',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'Small Scanner (ex. flatbed scanner)',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
        {
          computing_device_id: '',
          id: '',
          type: 'External Hard Drive',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        },
      ],

      others: [
        {
          computing_device_id: '',
          id: '',
          type: '',
          employee: '',
          training: '',
          f_services: '',
          g_administration: '',
          project_related: '',
          total: '',
        }
      ],

      q: 'q_2',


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
    main_frame_employee() {
      let main_frame = this.response_form.find((val) => val.type == 'Mainframe');
      let total = 0;
      if(main_frame){
        total = main_frame.employee + main_frame.training + main_frame.training + main_frame.f_service + main_frame.g_administration + main_frame.project_related;
      }
      return total;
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


  beforeDestroy() {
    EventBus.$off('validateForm');
  },
  

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
    this.getResponse_2();
  },


  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_1_1', next: '/client/survey/form/section_2/2_1_3', section: 2 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       if(!this.validateInputs()){
        //         this.saveReponse_2()
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     }
        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },

    fillFieldsWithZeros(){
      this.response_form.forEach(item => {
        item.employee = item.employee ? item.employee : 0;
        item.training = item.training ? item.training : 0;
        item.f_services = item.f_services ? item.f_services : 0;
        item.g_administration = item.g_administration ? item.g_administration : 0;
        item.project_related = item.project_related ? item.project_related : 0;
      });

      this.others.forEach(item => {
        item.employee = item.employee ? item.employee : 0;
        item.training = item.training ? item.training : 0;
        item.f_services = item.f_services ? item.f_services : 0;
        item.g_administration = item.g_administration ? item.g_administration : 0;
        item.project_related = item.project_related ? item.project_related : 0;
      });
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

    correntInput(item){
      if(item.employee >= 0 && item.training >= 0 && item.f_services >= 0 && item.g_administration >= 0 && item.project_related >= 0){
        return parseInt(item.employee) + parseInt(item.training) + parseInt(item.f_services) + parseInt(item.g_administration) + parseInt(item.project_related);
      }
      else if(!item.employee || !item.training || !item.f_services || !item.g_administration || !item.project_related){
        return null;
      }
     
      else{
        return parseInt(item.employee) + parseInt(item.training) + parseInt(item.f_services) + parseInt(item.g_administration) + parseInt(item.project_related);
      }
    },

    validateInputs(){
      let has_deficiency = false
      let message = 'The expected total number for certain fields does not match their actual total. Please review the input(s) listed below:<br><br> <ul>';
      this.response_form.forEach(item => {
        if(this.correntInput(item) != item.total){
          has_deficiency = true;
          message += `<li> ${item.type} </li>`;
        }
      });

      this.others.forEach(item => {
        if((item.type && item.type != '') && (this.correntInput(item) != item.total)){
          has_deficiency = true;
          message += `<li> ${item.type} </li>`;
        }
      });

      message += '</ul>';
      this.confirmation_dialog.title = 'Incorrect Input(s)'
      this.dialog_validation = has_deficiency;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `${message}`;

      return has_deficiency;
    },

    addMore(){
      this.others.push({ other: '', })
    },

    remove(index){
      this.others.splice(index, 1);
    },

    formatResponse(values){
      try {
        let response = values.find((val) => val.question_id == 105);

        if(response){
            response.computing_devices.forEach(element => {
              let item = this.response_form.find((val) => val.type == element.types);
              if(item){
                this.response_form[this.response_form.indexOf(item)].computing_device_id = element.id;
                this.response_form[this.response_form.indexOf(item)].total = element.number;

                if(element.count_per_usage){
                  this.response_form[this.response_form.indexOf(item)].id = element.count_per_usage.id;
                  this.response_form[this.response_form.indexOf(item)].employee = element.count_per_usage.employee;
                  this.response_form[this.response_form.indexOf(item)].training = element.count_per_usage.training;
                  this.response_form[this.response_form.indexOf(item)].f_services = element.count_per_usage.f_service;
                  this.response_form[this.response_form.indexOf(item)].g_administration = element.count_per_usage.g_administration;
                  this.response_form[this.response_form.indexOf(item)].project_related = element.count_per_usage.project_related;
                }
              }
            });

            let others = response.computing_devices.filter((value) => value.others == 1);

            if(others.length > 0){
              others = others.map((value) => {
                return {
                  computing_device_id: value.id,
                  id: value.count_per_usage ? value.count_per_usage.id : '',
                  type: value.types,
                  employee: value.count_per_usage ? value.count_per_usage.employee : '',
                  training: value.count_per_usage ? value.count_per_usage.training : '',
                  f_services: value.count_per_usage ? value.count_per_usage.f_service : '',
                  g_administration: value.count_per_usage ? value.count_per_usage.g_administration : '',
                  project_related: value.count_per_usage ? value.count_per_usage.project_related : '',
                  total: value.number,
                }
              });

              this.others = others;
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
        this.$store.dispatch('saveReponse_2', { responses: this.response_form, others: this.others, q: this.q})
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