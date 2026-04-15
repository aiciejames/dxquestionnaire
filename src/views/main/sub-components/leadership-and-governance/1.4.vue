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
          Does your institution emphasize alignment between institutional goals and efforts of its sub-units in <strong>digital priorities and planning</strong>?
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
      <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.question && response_form.question == 'No' ? 'required' : ''">
        <v-textarea
            :error-messages="errors"
            outlined
            rows="2"
            v-show="response_form.question && response_form.question == 'No'"
            class="ml-8"
            dense
            v-model="response_form.sub_question"
            label="Why ?"
            background-color="transparent"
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
          <v-btn color="primary" @click="removeCancelled()" text>Cancel</v-btn>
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
  name: 'Question_4',

  data() {
    return {
      title: '1.4 Alignment of institutional goals',

      previous: '/client/survey/form/3',
      next: '/client/survey/form/5',
      answer: null,
      overlay: false,

      response_form: {
        question: null,
        sub_question: null,
      },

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
    // questionResponse() {
    //   return this.response_form.question;
    // },

    subQuestionResponse(){
      return this.response_form.sub_question;
    },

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
        if(this.response_form.question && this.response_form.question == 'Yes'){
          if(!this.response_form.sub_question){
            this.response_form.sub_question = null;
          }
          else{
            this.showChangeConfirmation();
          }
        }
      },
    },

    // questionResponse(){
    //   this.saveReponse_1_4(true);
    // },

    subQuestionResponse(){
      this.saveExplaination();
    }
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_1_4();
  },
  
  beforeDestroy() {
    EventBus.$off('saveExplaination');
    EventBus.$off('validateForm');
  },
  

  methods: {
    saveExplaination: _.debounce(() => {
      EventBus.$emit('saveExplaination');
    },700),

    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `You are about to change your response into Yes. This will remove your previous inputs. Do you want to proceed?`;
    },

    removeConfirmed(){
      this.response_form.sub_question = null;
      this.confirmation_dialog.show = false;
    },

    removeCancelled(){
      this.confirmation_dialog.show = false;
      this.response_form.question = 'No';
    },

    activateEventListener(){
      EventBus.$on('saveExplaination', () => {
        this.saveReponse_1_4();
      });
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_1_4()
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

    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    formatResponse(value){
      try {
        this.response_form.question = value.find((val) => val.question_id == 7).answer;
        this.response_form.sub_question = value.find((val) => val.question_id == 8).answer;
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_4(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_4')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_4(showLoading = false){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_1_4', this.response_form)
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