<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="isClosed">
      <v-card-text>
        <p class="subtitle-1 mb-0">
          Does your institution have clear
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
                  <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> policies and guidelines </a>
                </template>
                <span>Click to view definition/examples</span>
              </v-tooltip>
            </template>

            <v-card color="blue lighten-3">
              <v-card-text>
                e.g. quality management system, operational procedures manual, protocol, citizens’ charter, among others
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
          to promote <span class="font-weight-bold">digital transformation</span>.
        </p>
        <ValidationProvider v-slot="{ errors }" name="This field" rules="required">
        <v-radio-group
          :error-messages="errors"
          v-model="response_form.question"
          column
          class="mt-0"
        >
          <v-row>
            <v-col cols="12" class="d-sm-flex align-center">
              <v-radio
                label="Yes"
                value="Yes"
              ></v-radio>
              <v-col cols="12" md="3" lg="3" v-if="response_form.question && response_form.question == 'Yes'">
                <v-menu
                  v-model="year_picker_menu"
                  :close-on-content-click="false"
                  transition="scale-transition"
                  offset-y
                  min-width="auto"
                >
                  <template v-slot:activator="{ on }">
                    <ValidationProvider v-slot="{ errors }" name="Year" :rules="response_form.question && response_form.question == 'Yes' ? 'required' : ''">
                    <v-text-field
                      dense
                      v-model="response_form.sub_question"
                      hint="What year was it developed"
                      persistent-hint
                      background-color="transparent"
                      v-on="on"
                      :error-messages="errors"
                      readonly
                      prepend-icon="mdi-calendar"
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
            </v-col>
          </v-row>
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

export default {
  name: 'Question_3',

  data() {
    return {
      title: '1.3 Established clear policy and guidelines',

      previous: '/client/survey/form/2',
      next: '/client/survey/form/4',
      overlay: false,

      year_picker_menu: false,
      dialog_menu: false,
      year_picker: null,
      form: {
        year_developed: '',
      },

      response_form: {
        question: null,
        sub_question: null,
      },
    };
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
        // this.saveReponse_1_3();
      },
    },
  },

  computed: {
    responded() {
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

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  created() {
    this.getResponse_1_3();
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
        //       this.saveReponse_1_3()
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
        this.response_form.question = value.find((val) => val.question_id == 5).answer;
        this.response_form.sub_question = value.find((val) => val.question_id == 6).answer;
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_3(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_3')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_3(){
      return new Promise((resolve, reject) => {
        this.overlay = true;
        this.$store.dispatch('saveReponse_1_3', this.response_form)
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