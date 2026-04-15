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
          Does your institution have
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
                  <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> functional mechanisms </a>
                </template>
                <span>Click to view definition/examples</span>
              </v-tooltip>
            </template>

            <v-card color="blue lighten-3">
              <v-card-text>
                <p class="mb-0">
                  Referring to the guidelines, procedures, protocol, Continuous Quality Improvement (CQI) Framework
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
          for the continuous enhancement and upgrading of the Institutional Support Systems depending on the varying needs of the users?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for this question" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value"
        >
          <v-radio
            label="Yes"
            value="Yes"
            hide-details
          ></v-radio>
          <v-radio
            label="No"
            value="No"
            hide-details
          ></v-radio>
        </v-radio-group>
        </ValidationProvider>
        <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value && response_form.value == 'No' ? 'required' : ''" class="w-100">
        <v-textarea
          :error-messages="errors"
          v-model="response_form.value_2"
          outlined
          rows="2"
          v-show="response_form.value && response_form.value == 'No'"
          class="ml-8"
          dense
          label="Why ?"
          background-color="transparent"
          hide-details="auto"
        ></v-textarea>
        </ValidationProvider>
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
  name: 'Question_5_9',

  data() {
    return {
      column: null,
      title: '5.9 Continuous Enhancement and Upgrading of the Institutional Support Systems',
      subtitle: 'Our institution has functional mechanisms for the continuous enhancement and upgrading of the Institutional Support Systems depending on the varying needs of the users.',

      previous: '/client/survey/form/section_5/8',
      next: '',

      overlay: false,
      q: 'q_9',

      response_form: {
        value: null,
        value_2: null,
      },

      dialog_menu: false,
    };
  },


  computed: {
    questionResponse() {
      return this.response_form.value;
    },

    subQuestionResponse(){
      return this.response_form.value_2;
    },

    responded(){
      if(this.response_form.value){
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

  watch: {
    response_form: {
      deep: true,
      handler() {
        if(this.response_form.value && this.response_form.value == 'Yes'){
          this.response_form.value_2 = null;
        }
      },
    },

    questionResponse(){
      console.log();
      // this.saveReponse_5(true);
    },

    subQuestionResponse(){
      this.saveExplaination();
    }
  },

  
  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('saveExplaination');
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_5();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 5 })
    },


    saveExplaination: _.debounce(() => {
      EventBus.$emit('saveExplaination');
    },700),

    activateEventListener(){
      // EventBus.$on('saveExplaination', () => {
      //   // this.saveReponse_5();
      // })
      // .$on('submitDomain', (val) => {
      //   try {
      //     if(val == 'Institutional Support Systems'){
      //       this.$refs.formObserver.validate().then((res) => {
      //         if(res){
      //           this.saveReponse_5(true)
      //           .then((res) => {
      //             EventBus.$emit('showAlert', { status: true, type: 'success', message: `Responses for the Institutional Support Systems domain have been saved successfully.`});
      //             // this.$router.push(val);
      //           })
      //         }
      //       })
      //     }
      //   } catch (error) {
      //     console.log(error);
      //   }
      // })
    },

    formatResponse(value){
      try {
        this.response_form.value = value.find((val) => val.question_id == 97).answer;
        this.response_form.value_2 = value.find((val) => val.question_id == 98).answer;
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
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_5(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_5', { response: this.response_form, q: this.q })
        .then((response) => {
          this.overlay = false;
          resolve(response)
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