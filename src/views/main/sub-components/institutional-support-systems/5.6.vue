<template>
  <div>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Which of the following Institutional support systems in your institution are already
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
                  <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> digitalized </a>
                </template>
                <span>Click to view definition/examples</span>
              </v-tooltip>
            </template>

            <v-card color="blue lighten-3">
              <v-card-text>
                <p class="mb-0">
                  Digitalization refers to the use of computers, mobile devices, internet, software applications, automated information systems, integration of digital technologies in teaching and learning.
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
          ? Check all that apply.
        </p>
        <v-checkbox
          v-model="selected"
          label="Procurement"
          value="Procurement"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Scholarships/Grant/Financial Aid"
          value="Scholarships/Grant/Financial Aid"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Student Admissions and Registration"
          value="Student Admissions and Registration"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Library Management"
          value="Library Management"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Website and Online Content Development"
          value="Website and Online Content Development"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Materials and Inventory"
          value="Materials and Inventory"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Digitized Payments"
          value="Digitized Payments"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Digital Signatures"
          value="Digital Signatures"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Online Surveys and Polls"
          value="Online Surveys and Polls"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Schedule Management System"
          value="Schedule Management System"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Security and Protection"
          value="Security and Protection"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Alumni Information System"
          value="Alumni Information System"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="External Affairs Management"
          value="External Affairs Management"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="IEC Productions"
          value="IEC Productions"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Others"
          value="Others"
        ></v-checkbox>
        <v-card-text class="pl-8 pt-0" v-if="selected.includes('Others')">
          <div class="d-flex align-center mt-2"
          v-for="(other, index) in others"
              :key="index"
          >
            <ValidationProvider v-slot="{ errors }" :name="`Other field no. ${index+1}`" :rules="selected.includes('Others') ? 'required' : ''" class="w-100">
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

    <!-- Error Dialog -->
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
    <!-- Error Dialog Ends -->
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
  name: 'Question_5_6',

  data() {
    return {
      column: null,
      title: '5.6 Digitalized Institutional Support Systems',
      subtitle: 'Which of the following Institutional support systems in your institution are already digitalized? Check all that apply.',

      previous: '/client/survey/form/section_5/5',
      next: '/client/survey/form/section_5/7',
      dialog_menu: false,

      overlay: false,

      selected: [],

      others: [
        {
          id: null,
          other: null,
        }
      ],

      q: 'q_6',

      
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

  watch: {
    selected(value) {
      if(!value.includes('Others')){
        this.others = [
                        {
                          other: '',
                          id: '',
                        }
                      ];
      }
      // this.saveReponse_5(true);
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
    EventBus.$off('validateForm');
    EventBus.$off('saveOthers');
  },


  created() {
    this.getResponse_5();
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 5 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {   
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_5(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     })
        //   } 
        //   else{
        //     this.confirmation_dialog.title = 'Field(s) are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `Kindly choose at least one item.`;
        //   }   
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },


    formIsValid(){  
      if(this.selected.length > 0){
        return true;
      }

      return false;
    },

    addMore(){
      this.others.push({ other: null, id: null })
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
        value.forEach(item => {
          this.selected.push(item.answer);
        });
      } catch (error) {
        console.log(error);
      }

      try {
        if(others.length > 0){
          this.others = [];
          others.forEach(other => {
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

    getResponse_5(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_5', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_5(showLoading = false){
      return new Promise((resolve, reject) => {   
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_5', { selected: this.selected, others: this.others, q: this.q })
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