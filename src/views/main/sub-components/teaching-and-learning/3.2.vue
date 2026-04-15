<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
      <v-card-text>
        <p class="subtitle-1">
          {{ subtitle }}
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value"
          column
        >
          <v-radio
            label="By a central unit"
            value="By a central unit"
          ></v-radio>
          <v-radio
            label="At faculty or departmental level only"
            value="At faculty or departmental level only"
          ></v-radio>
          <v-radio
            label="Responsibility is shared between the central and faculty-based digital learning units."
            value="Responsibility is shared between the central and faculty-based digital learning units."
          ></v-radio>
          <v-radio
            label="Others"
            value="Others"
            hide-details
          ></v-radio>
        </v-radio-group>
        </ValidationProvider>
        <v-card-text class="pl-8 pt-0" v-if="response_form.value && response_form.value == 'Others'">
          <div class="d-flex align-top mt-2"
          v-for="(other, index) in others"
              :key="index"
          >
            <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value && response_form.value == 'Others' ? 'required' : ''" class="w-100">
              <v-text-field
                :error-messages="errors"
                v-model="other.other"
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
      </v-form>
      </ValidationObserver>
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
  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');

export default {
  name: 'Question_3_2',

  data() {
    return {
      column: null,
      title: '3.2 Staff Support and Professional Development to Digitization',
      subtitle: 'How does your institution support the development of digitized enhanced learning (Please select just one option)',

      previous: '/client/survey/form/section_3/1',
      next: '/client/survey/form/section_3/3',
      overlay: false,

      response_form: {
        value: null,
      },
      q: 'q_2',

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
    response_form: {
      deep: true,
      handler() {
        // this.saveReponse_3();
        console.log();
      },
    },

    others: {
      deep: true,
      handler() {
        // this.  ();
        console.log('');
      },
    },
  },
  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_3();
  },

  
  beforeDestroy() {
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },


  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },

    saveOthers: _.debounce(() => {
      EventBus.$emit('saveOthers');
    },400),

    activateEventListener(){
      // EventBus.$on('saveOthers', () => {
      //   this.saveReponse_3(false);
      // });
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_3()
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
        this.response_form.value = value.find((val) => val.question_id == 40).answer;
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

    getResponse_3(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_3', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_3(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_3', { value: this.response_form, others: this.others, q: this.q })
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