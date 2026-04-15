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
          Does your institution use LMS for teaching & learning and management?
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.value"
          column
        >
          <v-radio
            label="Yes, fully used for all study programs"
            value="Yes, fully used for all study programs"
          ></v-radio>
          <v-radio
            label="Yes, partially used, only for some study programs"
            value="Yes, partially used, only for some study programs"
          ></v-radio>
          <v-radio
            label="No, LMS not available"
            value="No, LMS not available"
          ></v-radio>
        </v-radio-group>
        </ValidationProvider>
      </v-card-text>
    </v-card>
    <v-card elevation="1" class="mt-4" v-if="response_form.value && (response_form.value == 'Yes, fully used for all study programs' || response_form.value == 'Yes, partially used, only for some study programs')">
      <v-card-text>
        <p class="subtitle-1">
          How did your institution acquire your LMS?
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value && (response_form.value == 'Yes, fully used for all study programs' || response_form.value == 'Yes, partially used, only for some study programs') ? 'required' : ''">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_2"
        >
          <v-radio
            label="Subscription"
            value="Subscription"
          ></v-radio>
          <v-radio
            label="In-house development"
            value="In-house development"
          ></v-radio>
          <v-radio
            label="Rental per student-user"
            value="Rental per student-user"
          ></v-radio>
          <v-radio
            label="Others"
            value="Others"
            hide-details
          ></v-radio>
        </v-radio-group>
      </ValidationProvider>
        <v-card-text class="pl-8 pt-0" v-if="response_form.value_2 && response_form.value_2 == 'Others'">
          <div class="d-flex align-top mt-2"
          v-for="(other, index) in others"
              :key="index"
          >
          <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value_2 && response_form.value_2 == 'Others' ? 'required' : ''" class="w-100">
            <v-text-field
              v-model="other.other"
              :error-messages="errors"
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
    </v-card>
    <v-card elevation="1" class="mt-4" v-if="response_form.value_2 && response_form.value_2 == 'Subscription'">
      <v-card-text>
        <p class="subtitle-1">
          If subscribed, please identify the brand.
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" :rules="response_form.value_2 && response_form.value_2 == 'Subscription' ? 'required' : ''">
        <v-radio-group
          :error-messages="errors"
          column
          v-model="response_form.value_3"
        >
          <v-radio
            label="Moodle"
            value="Moodle"
          ></v-radio>
          <v-radio
            label="Canvas"
            value="Canvas"
          ></v-radio>
          <v-radio
            label="Blackboard"
            value="Blackboard"
          ></v-radio>
          <v-radio
            label="Quipper"
            value="Quipper"
          ></v-radio>
          <v-radio
            label="Odilo"
            value="Odilo"
          ></v-radio>
          <v-radio
            label="Others"
            value="Others"
            hide-details
          ></v-radio>
          
          <v-card-text class="pl-8 pt-0" v-if="response_form.value_3 && response_form.value_3 == 'Others'">
            <div class="d-flex align-center mt-2"
            v-for="(other, index) in others_2"
                :key="index"
            >
              <v-text-field
                v-model="other.other"
                hide-details
                outlined
                dense
                label="Please specify"
              >

              </v-text-field>
              <template v-if="index > 0 || others_2.length > 1">
                <v-btn :disabled="isClosed" color="error" class="ml-2" @click="remove2(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
              </template>
              <template v-if="index == others_2.length - 1">
                <v-btn :disabled="isClosed" color="success" class="ml-2" @click="addMore2()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
              </template>
            </div>
          </v-card-text>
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
  name: 'Question_3_4',

  data() {
    return {
      column: null,
      title: '3.4  Learning Management System (LMS) Used',
      subtitle: 'Our institution uses LMS for online teaching and learning and management?',

      previous: '/client/survey/form/section_3/3',
      next: '/client/survey/form/section_3/5',

      overlay: false,


      others: [
        {
          id: '',
          other: ''
        }
      ],
      selected_index: null,

      others_2: [
        {
          id: '',
          other: ''
        }
      ],
      selected_index_2: null,

      response_form: {
        value: null,
        value_2: null,
        value_3: null,
        q: 'q_4',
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
    value() {
      return this.response_form.value;
    },

    value2() {
      return this.response_form.value_2;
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
        // this.saveReponse_3();
        console.log();
      },
    },

    value(){
      if(this.response_form.value == 'No, LMS not available'){
        this.response_form.value_2 = null;
        this.response_form.value_3 = null;
      }
    },

    value2(){
      if(this.response_form.value != 'Subscription'){
        this.response_form.value_3 = null;
      }
    },

    others: {
      deep: true,
      handler() {
        // this.saveOthers();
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
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 3 })
    },

    activateEventListener(){
      // EventBus.$on('saveOthers', () => {
      //   this.saveReponse_3(false);
      // });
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

    addMore(){
      this.others.push({ id: '', other: ''})
    },

    removeConfirmed(){
      if(this.selected_index){
        this.others.splice(this.selected_index, 1);
      }
      else if(this.selected_index_2){
        this.others_2.splice(this.selected_index_2, 1);
      }
      this.confirmation_dialog.show = false;
      this.selected_index = null;
      this.selected_index_2 = null;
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

    addMore2(){
      this.others_2.push({ id: '', other: ''})
    },

    remove2(index, other){
      this.selected_index_2 = index;

      if(other.other){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.other}</strong> ?`;
      }
      else{
        this.others_2.splice(index, 1);
      }
    },

    formatResponse(values, others){
      try {
        this.response_form.value = values.find((val) => val.question_id == 42).answer;
        this.response_form.value_2 = values.find((val) => val.question_id == 44).answer;
        setTimeout(() => {
          this.response_form.value_3 = values.find((val) => val.question_id == 43).answer;
        }, 1000);
      } catch (error) {
        console.log(error);
      }

      try {
        console.log(others)
        if(others.length > 0){
          let _others = others.filter((val) => val.question_id == 44);
          let _others_2 = others.filter((val) => val.question_id == 43);

          this.others = [];
          _others.forEach(other => {
            this.others.push({
              id: other.id,
              other: other.other
            });
          });
          
          this.others_2 = [];
          _others_2.forEach(other => {
            this.others_2.push({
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
        this.$store.dispatch('saveReponse_3', { response: this.response_form, others: this.others, others_2: this.others_2, q: this.response_form.q })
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