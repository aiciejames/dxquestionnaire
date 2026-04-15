<template>
  <div>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay || isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          {{ subtitle }}
        </p>
      </v-card-text>
    </v-card>

    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Blended learning
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for blended learning" rules="required">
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
    </v-card>

    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1">
          Fully online degree programs
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for fully online degree programs" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_2"
          column
        >
          <v-radio
            label="Yes"
            value="Yes"
            hide-details="auto"
          ></v-radio>
          <v-card-text class="pl-8 pt-0" v-if="response_form.value_2 && response_form.value_2 == 'Yes'">
            <div class="d-flex align-center mt-2"
              v-for="(item, index) in specified"
              :key="index"
            >
              <ValidationProvider v-slot="{ errors }" name="Program field" :rules="response_form.value_2 && response_form.value_2 == 'Yes' ? 'required' : ''" class="w-100">
              <v-text-field
                :error-messages="errors"
                v-model="item.program"
                hide-details="auto"
                outlined
                dense
                label="Please specify"
              >
              </v-text-field>
              </ValidationProvider>
              <template v-if="index > 0 || specified.length > 1">
                <v-btn color="error" class="ml-2" @click="remove(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
              </template>
              <template v-if="index == specified.length - 1">
                <v-btn color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
              </template>
            </div>
          </v-card-text>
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
          Virtual student mobility
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for virtual student mobility" rules="required">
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
          Online short courses (non-degree) that earn certificates, micro-credentials, badges, or similar
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for online short courses (non-degree) that earn certificates, micro-credentials, badges, or similar" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value_4"
          column
        >
          <v-radio
            label="Yes"
            value="Yes"
            hide-details
          ></v-radio>
          <v-card-text class="pl-8 pt-0" v-if="response_form.value_4 && response_form.value_4 == 'Yes'">
            <div class="d-flex align-center mt-2"
            v-for="(item, index) in specified_2"
                :key="index"
            >
              <ValidationProvider v-slot="{ errors }" name="Course field" :rules="response_form.value_4 && response_form.value_4 == 'Yes' ? 'required' : ''" class="w-100">
                <v-text-field
                  :error-messages="errors"
                  v-model="item.program"
                  hide-details="auto"
                  outlined
                  dense
                  label="Please specify"
                >

                </v-text-field>
              </ValidationProvider>
              <template v-if="index > 0 || specified_2.length > 1">
                <v-btn color="error" class="ml-2" @click="remove2(index)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
              </template>
              <template v-if="index == specified_2.length - 1">
                <v-btn color="success" class="ml-2" @click="addMore2()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
              </template>
            </div>
          </v-card-text>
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
import { extend, setInteractionMode, } from "vee-validate";
import { required, email, min, max, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} is required',
})



export default {
  name: 'Question_3_8',

  data() {
    return {
      column: null,
      title: '3.8 Curricula and Modes of Delivery',
      subtitle: 'Does your institution offer the following delivery modes?  ',

      previous: '/client/survey/form/section_3/7',
      next: '/client/survey/form/section_3/9',

      overlay: false,

      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        value_4: null,
        q: 'q_8',
      },

      specified: [
        {
          id: null,
          program: null,
        }
      ],

      specified_2: [
        {
          id: null,
          program: null,
        }
      ],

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

      to_be_changed_value: null
    };
  },


  watch: {
    response_form: {
      deep: true,
      handler() {
        console.log();
        // this.saveReponse_3();
      },
    },

    specified: {
      deep: true,
      handler(){
        console.log();
        // this.saveSpecified();
      }
    },

    specified_2: {
      deep: true,
      handler() {
        console.log();
        // this.saveSpecified2();
      }
    },

    full_online_programs(newValue) {
      this.to_be_changed_value = 56;
      if(newValue == 'No' && this.specified[0].program != null && this.specified[0].program != ''){
        this.showChangeConfirmation();
      }
    },

    online_short_courses(newValue){
      this.to_be_changed_value = 58;
      if(newValue == 'No' && this.specified_2[0].program != null && this.specified_2[0].program != ''){
        this.showChangeConfirmation();
      }
    }
  },

  beforeDestroy() {
    EventBus.$off('validateForm');
  },
  

  computed: {
    full_online_programs() {
      return this.response_form.value_2;
    },

    online_short_courses(){
      return this.response_form.value_4;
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
    this.getResponse_3();
  },


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {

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


    showChangeConfirmation(){
      this.confirmation_dialog.title = 'Confirmation'
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.message = `You are about to change your response into "No". This will remove your previous inputs. Do you want to proceed?`;
    },

    removeConfirmed(){
      if(this.to_be_changed_value == 56){
        this.specified = [
          {
            id: null,
            program: null,
          }
        ];
      }

      else if(this.to_be_changed_value == 58){
        this.specified_2 = [
          {
            id: null,
            program: null,
          }
        ]
      }
      this.confirmation_dialog.show = false;
    },

    removeCancelled(){
      if(this.to_be_changed_value == 56){
        this.response_form.value_2 = 'Yes';
      }

      else if(this.to_be_changed_value == 58){

        this.response_form.value_4 = 'Yes';
      }
      this.confirmation_dialog.show = false;
    },



    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },

    addMore(){
      this.specified.push({ id: null, program: null })
    },

    remove(index){
      this.specified.splice(index, 1);
    },

    addMore2(){
      this.specified_2.push({ id: null, program: null })
    },

    remove2(index){
      this.specified_2.splice(index, 1);
    },


    formatResponse(value){
      try {
        let response_for_56 = value.find((val) => val.question_id == 56);
        let response_for_58 = value.find((val) => val.question_id == 58);
        this.response_form.value = value.find((val) => val.question_id == 55).answer;
        this.response_form.value_2 = response_for_56.answer;

        if(response_for_56.full_online_programs && response_for_56.full_online_programs.length > 0){
          this.specified = response_for_56.full_online_programs.map((val) => { return {id: val.id, program: val.program} });
        }


        this.response_form.value_3 = value.find((val) => val.question_id == 57).answer;
        this.response_form.value_4 = value.find((val) => val.question_id == 58).answer;

        
        if(response_for_58.online_short_courses && response_for_58.online_short_courses.length > 0){
          this.specified_2 = response_for_58.online_short_courses.map((val) => { return {id: val.id, program: val.program} });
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
      // this.$store.dispatch('getResponse_3', { q: this.response_form.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_3(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_3', { response: this.response_form, specified: this.specified, specified_2: this.specified_2, q: this.response_form.q })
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