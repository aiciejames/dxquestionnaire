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
          Does your institution have institutionalized the utilization of the fully automated Institutional Support Systems ?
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
          ></v-radio>
          <v-radio
            label="No"
            value="No"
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
  name: 'Question_5_8',

  data() {
    return {
      column: null,
      title: '5.8 Institutionalization on the utilization of the Automated Institutional Support Systems',
      subtitle: 'Our institution has institutionalized the utilization of the fully automated Institutional Support Systems.',

      previous: '/client/survey/form/section_5/7',
      next: '/client/survey/form/section_5/9',

      overlay: false,
      q: 'q_8',

      response_form: {
        value: null,
        value_2: null,
      },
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
      this.saveReponse_5(true);
    },

    subQuestionResponse(){
      this.saveExplaination();
    }
  },

        
  beforeDestroy() {
    EventBus.$off('saveExplaination');
    EventBus.$off('validateForm');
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
      EventBus.$on('saveExplaination', () => {
        // this.saveReponse_5();
      })
      .$on('validateForm', (val) => {
        this.$router.push(val);

        // try {   
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_5(true)
        //       .then(() => {
        //         this.$router.push(val);
        //       })
        //     }
        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      })
    },

    formatResponse(value){
      try {
        this.response_form.value = value.find((val) => val.question_id == 95).answer;
        this.response_form.value_2 = value.find((val) => val.question_id == 96).answer;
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