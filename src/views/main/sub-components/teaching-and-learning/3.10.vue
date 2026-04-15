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
          Does your institution provide an adequate training for teachers to make effective use of digitalization in teaching and learning ?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 1 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have strong leadership at the faculty level to support digitalization ?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 2 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_2"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have <u>sufficient</u> staffing plan to support digitalization ?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 3 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_3"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have <u>sustainable</u> staffing plan to support digitalization ?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 4 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_4"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-title>
        Does your institution support teaching personnel with:
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Digital skills training opportunities
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 5 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_5"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Online platforms for exchange and collaboration of teachers
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 6 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_6"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Online repositories for educational materials
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 7 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_7"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          A center / unit that supports teachers on all technical issues
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 8 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_8"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          A center / unit that supports teachers on digitally enhanced learning & teaching
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 9 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_9"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Licenses for video conferencing software/platforms for teachers
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 10 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_10"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Incentives (funding) for teachers or departments to engage in online teaching
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 11 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_11"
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
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Financial compensation or royalties to teachers co creating digital curricula and materials
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for question 12 under this section" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_12"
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
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})
export default {
  name: 'Question_3_10',

  data() {
    return {
      column: null,
      title: '3.10 Support and Professional Development for Teaching Personnel towards Digitalization',
      subtitle: 'Our institution provides adequate training for teachers to make effective use of digitalization in teaching and learning.',

      previous: '/client/survey/form/section_3/9',
      next: '/client/survey/form/section_3/11',

      overlay: false,

      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        value_4: null,
        value_5: null,
        value_6: null,
        value_7: null,
        value_8: null,
        value_9: null,
        value_10: null,
        value_11: null,
        value_12: null,
        q: 'q_10',
      },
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
        console.log();
        // this.saveReponse_3();
      },
    },
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  
  beforeDestroy() {
    EventBus.$off('validateForm');
  },

  created() {
    this.getResponse_3();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {        
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_3(true)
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

    formatResponse(value){
      try {
        this.response_form.value = value.find((val) => val.question_id == 61).answer;
        this.response_form.value_2 = value.find((val) => val.question_id == 62).answer;
        this.response_form.value_3 = value.find((val) => val.question_id == 63).answer;
        this.response_form.value_4 = value.find((val) => val.question_id == 64).answer;
        this.response_form.value_5 = value.find((val) => val.question_id == 65).answer;
        this.response_form.value_6 = value.find((val) => val.question_id == 66).answer;
        this.response_form.value_7 = value.find((val) => val.question_id == 67).answer;
        this.response_form.value_8 = value.find((val) => val.question_id == 68).answer;
        this.response_form.value_9 = value.find((val) => val.question_id == 69).answer;
        this.response_form.value_10 = value.find((val) => val.question_id == 70).answer;
        this.response_form.value_11 = value.find((val) => val.question_id == 71).answer;
        this.response_form.value_12 = value.find((val) => val.question_id == 72).answer;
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
      // this.$store.dispatch('getResponse_3', { q: this.response_form.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_3(showLoading = true){
      return new Promise((resolve, reject) => {        
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_3', { response: this.response_form, q: this.response_form.q })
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