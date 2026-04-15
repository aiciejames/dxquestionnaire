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
          {{ subtitle }}
        </p>
        <v-checkbox
          v-model="selected"
          label="Our strategy"
          value="Our strategy"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Proactive participation of staff and students"
          value="Proactive participation of staff and students"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Professional development and training"
          value="Professional development and training"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Major investments in equipment and infrastructure"
          value="Major investments in equipment and infrastructure"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Projects with other higher education institutions/partners (e.g. industry)"
          value="Projects with other higher education institutions/partners (e.g. industry)"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="International exchange and cooperation / Collaboration with other HEIs"
          value="International exchange and cooperation / Collaboration with other HEIs"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="National initiatives and/or targeted funding support"
          value="National initiatives and/or targeted funding support"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Collection and analysis of data and information on state of development and needs in different parts of the institution"
          value="Collection and analysis of data and information on state of development and needs in different parts of the institution"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="An audit-like process, to better understand the strengths and weaknesses of the institution"
          value="An audit-like process, to better understand the strengths and weaknesses of the institution"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Use of a self-evaluation tool, which gathers data as a basis for a strategy discussion"
          value="Use of a self-evaluation tool, which gathers data as a basis for a strategy discussion"
          hide-details
        ></v-checkbox>
        <v-checkbox
          v-model="selected"
          label="Others"
          value="Others"
          hide-details
        ></v-checkbox>
        <v-card-text class="pl-8" v-if="selected.includes('Others')">
          <div class="d-flex align-center mt-2"
          v-for="(other, index) in others"
              :key="index"
          >
            <v-text-field
              v-model="other.other"
              hide-details
              outlined
              dense
              label="Please specify"
            >

            </v-text-field>
            <template v-if="index > 0 || others.length > 1">
              <v-btn :disabled="isClosed" color="error" class="ml-2"  @click="remove(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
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
  name: 'Question_7_1',

  data() {
    return {
      column: null,
      title: '7.2 Enablers of digitally transformed institutions',
      subtitle: 'What are the enablers of digitally transformed teaching and learning in your institution? Please check all that apply:',

      previous: '/client/survey/form/section_7/1',
      next: '/client/survey/form/section_7/3',

      overlay: false,

      selected: [],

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
      /** Confirmation Dialog Ends */
      dialog_validation: false,
    };
  },

  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('saveOthers');
  },
  

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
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
      this.saveReponse_7_2(true);
    },

    others: {
      deep: true,
      handler() {
        this.saveOthers();
      },
    },
  },

  computed: {
    responded(){
      if(this.selected.length > 0){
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
  

  created() {
    this.getResponse_7_2();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 7 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      EventBus.$on('saveOthers', () => {
        // this.saveReponse_7_2();
      })
      .$on('validateForm', (val) => {
        this.$router.push(val);

        // try {
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_7_2(true)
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

    getResponse_7_2(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_7_2')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_7_2(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_7_2', { selected: this.selected, others: this.others })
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