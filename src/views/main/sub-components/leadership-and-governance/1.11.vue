<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="isClosed">
      <v-card-text>
        <p class="subtitle-1"> 
          Does your institution use data analytics / executive dashboards / decision support systems in exercising its leadership and governance?
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.question"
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

export default {
  name: 'Question_11',

  data() {
    return {
      previous: '/client/survey/form/10',
      next: '/client/survey/form/12',

      title: '1.11 Use of data analytics / executive dashboards / decision support systems in leadership and governance',
      subtitle: 'Is your institution using data analytics, executive dashboards, decision support systems in exercising its leadership and governance?',
      overlay: false,

      response_form: {
        question: null,
      },
    };
  },

  computed: {
    responded(){
      if(this.response_form.question){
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
        console.log();
        // this.saveReponse_1_11(true);
      },
    },
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_1_11();
  },


  beforeDestroy() {
    EventBus.$off('validateForm')
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_1_11(true)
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
        this.response_form.question = value.find((val) => val.question_id == 19).answer;
      } catch (error) {
        console.log(error);
      }
    },


    getResponse_1_11(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_11')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_11(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_1_11', this.response_form)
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

</style>