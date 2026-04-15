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
          Are digitally enhanced teaching and learning considered in the internal quality assurance (QA) processes at your institution?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for this question" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value"
        >
          <v-radio
            label="Yes, integrated into our regular internal QA"
            value="Yes, integrated into our regular internal QA"
          ></v-radio>
          <v-radio
            label="Yes, there is a special approach for digitally enhanced learning"
            value="Yes, there is a special approach for digitally enhanced learning"
          ></v-radio>
          <v-radio
            label="No, but it is under discussion"
            value="No, but it is under discussion"
          ></v-radio>
          <v-radio
            label="No"
            value="No"
          ></v-radio>
        </v-radio-group>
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
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})

export default {
  name: 'Question_3_6',
  data() {
    return {
      column: null,
      title: '3.6 Internal Quality Assurance',

      previous: '/client/survey/form/section_3/5',
      next: '/client/survey/form/section_3/7',

      overlay: false,

      response_form: {
        value: null,
        q: 'q_6',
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
        this.response_form.value = value.find((val) => val.question_id == 52).answer;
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