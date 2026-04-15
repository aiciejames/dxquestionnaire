<template>
  <div>
    <v-card elevation="1" >
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="isLoading||isClosed">
      <v-card-text>
        <p class="subtitle-1">
          
          Is it part of your institution’s vision and mission statement to promote the institution’s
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
                    <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> Digital Transformation (DX) </a>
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
          ?

        </p>
        <ValidationProvider v-slot="{ errors }" name="Question">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.question"
          column
          vid="ans"
        >
          <v-row>
            <v-col cols="12" class="d-sm-flex align-center">
              <v-radio
                label="Yes"
                value="Yes"
              ></v-radio>
              <template v-if="response_form.question && response_form.question == 'Yes'">
              <v-col cols="12" md="6" lg="6">
                <v-menu
                  v-model="year_picker_menu"
                  :close-on-content-click="false"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on }">
                      <ValidationProvider v-slot="{ errors }" name="Year">
                      <v-text-field
                        dense
                        v-model="response_form.sub_question"
                        persistent-hint
                        background-color="transparent"
                        v-on="on"
                        :error-messages="errors"
                        label="What year was it developed"
                        readonly
                        prepend-icon="mdi-calendar"
                        clearable
                      ></v-text-field>
                    </ValidationProvider>
                  </template>
                  <v-date-picker
                    reactive
                    ref="YearPickerRef"
                    :max="new Date().toISOString().substr(0, 10)"
                    v-model="year_picker"
                  ></v-date-picker>
                </v-menu>
              </v-col>
              </template>
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" class="d-sm-flex align-center pb-0">
              <v-radio
                label="No"
                value="No"
              ></v-radio>
            </v-col>
          </v-row>
        </v-radio-group>

        <v-card-text class="pa-0 pl-8" v-if="response_form.question == 'No'">
          <p class="subtitle-1">
            Was it part of the strategic Plan?
          </p>
          <ValidationProvider v-slot="{ errors }" name="This field">
          <v-radio-group
            row
            :error-messages="errors"
            v-model="response_form.sub_question_2"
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
import { required, required_if, email, min, max, confirmed, digits } from "vee-validate/dist/rules";
setInteractionMode('eager')

extend('required_if', {
  ...required_if,
  message: '{_field_} must be numeric and exactly 11 digits',
})

export default {
  name: 'Question_1',

  data() {
    return {
      column: null,
      title: '1.1 Vision Statement',

      previous: '',
      next: '/client/survey/form/2',
      isLoading: false,

      year_picker_menu: false,
      year_picker: null,
      dialog_menu: false,
      
      response_form: {
        question: null,
        sub_question: null,
        sub_question_2: null,
      },

      overlay: false,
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
    year_picker_menu (val) {
      val && setTimeout(() => (this.$refs.YearPickerRef.activePicker = 'YEAR'))
    },

    year_picker(val){
      this.year_picker_menu = false;
      this.response_form.sub_question = (val.slice(0, -6));
    },

    response_form: {
      deep: true,
      handler() {
        if(this.response_form.question && this.response_form.question == 'No'){
          this.response_form.sub_question = null;
        }

        if(this.response_form.question && this.response_form.question == 'Yes'){
          this.response_form.sub_question_2 = null;
        }
      },
    },
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_1_1();
  },

  
  beforeDestroy() {
    EventBus.$off('validateForm');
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
        //       this.saveReponse_1_1()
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
        this.response_form.question = value.find((val) => val.question_id == 1).answer;
        this.response_form.sub_question = value.find((val) => val.question_id == 2).answer;
        this.response_form.sub_question_2 = value.find((val) => val.question_id == 3).answer;
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_1(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);

      // this.$store.dispatch('getResponse_1_1')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    async saveReponse_1_1(){
      return new Promise((resolve, reject) => {
        this.overlay = true;
        this.$store.dispatch('saveReponse_1_1', this.response_form)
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