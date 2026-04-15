<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        3.11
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
                <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text mx-2"> Digital Transformation </a>
              </template>
              <span>Click to view definition/examples</span>
            </v-tooltip>
          </template>

          <v-card color="blue lighten-3">
            <v-card-text>
              <p>
                “DX is a series of deep and coordinated culture, workforce, and technology shifts that enable new educational and operating models and transform an institution’s business model,
                strategic directions, and value proposition” (Brooks & McCormack, 2020). 
              </p>
              <p class="mb-0">
                “DX is leveraging technologies to enable major education improvements, enhance learners and instructors’ experiences, and create new instructional models through policies,
                  planning, partnerships and support” (Martin and Xie, 2022).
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
        of Teaching and Learning
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have clear evidence of
          <v-menu
          v-model="dialog_menu_2"
          :close-on-content-click="false"
          :nudge-width="200"
          max-width="400px"
          offset-x
          transition="fab-transition"
        >
          <template v-slot:activator="{ on: menu, attrs }">
            <v-tooltip top>
              <template v-slot:activator="{ on: tooltip }">
                <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text mx-2"> digital transformation </a>
              </template>
              <span>Click to view definition/examples</span>
            </v-tooltip>
          </template>

          <v-card color="blue lighten-3">
            <v-card-text>
              <p>
                “DX is a series of deep and coordinated culture, workforce, and technology shifts that enable new educational and operating models and transform an institution’s business model,
                strategic directions, and value proposition” (Brooks & McCormack, 2020). 
              </p>
              <p class="mb-0">
                “DX is leveraging technologies to enable major education improvements, enhance learners and instructors’ experiences, and create new instructional models through policies,
                  planning, partnerships and support” (Martin and Xie, 2022).
              </p>
            </v-card-text>

            <v-divider></v-divider>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                color="primary"
                text
                @click="dialog_menu_2 = false"
              >
                Close
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-menu>
          of the teaching and learning processes ?
        </p>
        <ValidationProvider v-slot="{ errors }" name="Response for this question" rules="required">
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
  name: 'Question_3_11',

  data() {
    return {
      column: null,
      title: '3.11 Digital Transformation of Teaching and Learning',
      subtitle: 'Does your institution have clear evidence of digital transformation of the teaching and learning processes?',

      previous: '/client/survey/form/section_3/10',
      next: '/client/survey/form/section_3/12',

      overlay: false,

      dialog_menu: false,
      dialog_menu_2: false,

      response_form: {
        value: null,
        q: 'q_11',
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
        this.response_form.value = value.find((val) => val.question_id == 73).answer;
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