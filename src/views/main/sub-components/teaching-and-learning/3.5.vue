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
          Are digitally enhanced teaching and learning considered in your policies and measures on the following? 
        </p>
        <v-card-text class="pa-0">
          <p class="subtitle-1">
            Data protection
          </p>
          <ValidationProvider v-slot="{ errors }" name="Answer for data protection" rules="required">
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
        </v-card-text>
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Cyber security
        </p>
        <ValidationProvider v-slot="{ errors }" name="Answer for cyber security" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_2"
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
          Intellectual property
        </p>
        <ValidationProvider v-slot="{ errors }" name="Answer for intellectual property" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_3"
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
          Ethics and integrity
        </p>
        <ValidationProvider v-slot="{ errors }" name="Answer for ethics and integrity" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_4"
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
          Examination and testing (identification, verification etc.)
        </p>
        <ValidationProvider v-slot="{ errors }" name="Answer for examination and testing" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_5"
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
          Detection and prevention of plagiarism
        </p>
        <ValidationProvider v-slot="{ errors }" name="Answer for detection and prevention of plagiarism" rules="required">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_6"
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

export default {
  name: 'Question_3_5',

  data() {
    return {
      column: null,
      title: '3.5 Policies and Measures for Digitally Enhanced Teaching and Learning',
      subtitle: 'Are digitally enhanced teaching and learning considered in your policies and measures for <u>_____________</u>',

      previous: '/client/survey/form/section_3/4',
      next: '/client/survey/form/section_3/6',
      overlay: false,

      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        value_4: null,
        value_5: null,
        value_6: null,
        q: 'q_5',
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
        // this.saveReponse_3();
        console.log();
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
    EventBus.$off('validateForm');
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

    formatResponse(values, others){
      try {
        this.response_form.value = values.find((val) => val.question_id == 46).answer;
        this.response_form.value_2 = values.find((val) => val.question_id == 47).answer;
        this.response_form.value_3 = values.find((val) => val.question_id == 48).answer;
        this.response_form.value_4 = values.find((val) => val.question_id == 49).answer;
        this.response_form.value_5 = values.find((val) => val.question_id == 50).answer;
        this.response_form.value_6 = values.find((val) => val.question_id == 51).answer;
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
      //   this.formatResponse(response.data.responses, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_3(showLoading = true){
      return new Promise((resolve, reject) => {    
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_3', { response: this.response_form, others: this.others, q: this.response_form.q })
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