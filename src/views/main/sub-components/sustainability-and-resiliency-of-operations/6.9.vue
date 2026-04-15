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
          Generally, how do you describe the digital capability of your institution’s personnel (<strong>teaching</strong> and <strong>non-teaching</strong>)?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for this item" rules="required" class="w-100">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value"
        >
          <v-radio
            label="Mature (Enormous digital experience, operates with deep understanding and has great flexibility.)"
            value="Mature (Enormous digital experience, operates with deep understanding and has great flexibility.)"
          ></v-radio>
          <v-radio
            label="Proficient (Digitally capable, flexible, increased accuracy but needs deep understanding.)"
            value="Proficient (Digitally capable, flexible, increased accuracy but needs deep understanding.)"
          ></v-radio>
          <v-radio
            label="Beginner (Limited digital experience, little understanding of digital context and with limited skills.)"
            value="Beginner (Limited digital experience, little understanding of digital context and with limited skills.)"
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
  name: 'Question_6_9',

  data() {
    return {
      column: null,
      title: '6.9 Digitally Capable Workforce',
      subtitle: 'Generally, how do you describe the digital capability of your institution’s personnel?',

      previous: '/client/survey/form/section_6/8',
      next: '/client/survey/form/section_6/10',

      overlay: false,

      response_form: {
        value: null,
        q: 'q_9'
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
        // this.saveReponse_6();
      },
    },
  },


  beforeDestroy() {
    EventBus.$off('validateForm');
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_6();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 6 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {        
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_6(true)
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
        this.response_form.value = value.find((val) => val.question_id == 37).answer;
      } catch (error) {
        console.log(error);
      }
    },


    getResponse_6(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_6', { q: this.response_form.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_6(){
      return new Promise((resolve, reject) => {
        this.overlay = true;
        this.$store.dispatch('saveReponse_6', this.response_form)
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