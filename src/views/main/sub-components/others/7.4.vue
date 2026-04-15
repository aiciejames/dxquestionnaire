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
          {{ subtitle }}
        </p>
        <v-card-text>
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">
                    Outcomes
                  </th>
                  <th class="text-center">
                    Not at all
                  </th>
                  <th class="text-center">
                    To some extent
                  </th>
                  <th class="text-center">
                    To a large extent
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in response_form" :key="index"
                >
                  <td>{{ item.impact_of_digital_transformation }}</td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="Not at all"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="To some extent"
                      ></v-checkbox>
                    </div>
                  </td>
                  <td class="pa-2">
                    <div class="d-md-flex justify-center align-center">
                      <v-checkbox
                        v-model="item.value"
                        class="align-center justify-center  "
                        label=""
                        value="To a large extent"
                      ></v-checkbox>
                    </div>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
        </v-card-text>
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
    <v-dialog v-model="dialog_validation" max-width="650" persistent>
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
          <v-btn color="primary" @click="dialog_validation = false" text>Okay</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->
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
  name: 'Question_7_1',

  data() {
    return {
      column: null,
      title: '7.4 Impact of Digital Transformation',
      subtitle: 'To what extent does the digital transformation of your institution have impacted the following ?',

      previous: '/client/survey/form/section_7/3',
      next: '',
      overlay: false,

      response_form: [
        {
          impact_of_digital_transformation: 'Ease of Doing Business',
          value: ''
        },
        
        {
          impact_of_digital_transformation: 'Streamlining of Processes and Services',
          value: ''
        },
        {
          impact_of_digital_transformation: 'Digitization and Digitalization of Processes and Services',
          value: ''
        },
        {
          impact_of_digital_transformation: 'Improving Stakeholders’ Experience',
          value: ''
        },
        {
          impact_of_digital_transformation: 'Cost Efficiency and Effectiveness',
          value: ''
        },
        {
          impact_of_digital_transformation: 'Increased Productivity',
          value: ''
        },
        {
          impact_of_digital_transformation: 'Sustainability and Resiliency of Operations',
          value: ''
        },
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
      dialog_validation: false,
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

  created() {
    this.getResponse_7_4();
  },
  

  watch: {
    response_form: {
      deep: true,
      handler() {
        this.saveReponse_7_4();
      },
    },
  },

  beforeDestroy() {
    EventBus.$off('validateForm');
    EventBus.$off('submitDomain');
  },


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 7 })
    },


    activateEventListener(){
      EventBus.$on('submitDomain', (val) => {
        // try {
        //   if(val == 'Others'){
        //     if(this.formIsValid()){
        //       this.$refs.formObserver.validate().then((res) => {
        //         if(res){
        //           this.saveReponse_7_4(true)
        //           .then(() => {
        //               EventBus.$emit('showAlert', { status: true, type: 'success', message: `Responses for the Others domain have been saved successfully.`});
        //             // this.$router.push(val);
        //           })
        //         }
        //       })
        //     }
        //     else{
        //       let message = null;
        //       message = 'Please check at least one entry of the following:<br> <ul>';

        //       this.response_form.forEach(item => {   
        //         if(!item.value || item.value == ''){
        //           message += `<li>${item.impact_of_digital_transformation}</li>`;
        //         }
        //       });
              
        //       message += '</ul>';

        //       this.confirmation_dialog.title = 'Field(s) are required'
        //       this.dialog_validation = true;
        //       this.confirmation_dialog.color = 'red';
        //       this.confirmation_dialog.message = `${message}`;
        //     }
        //   }
        // } catch (error) {
        //   console.log(error);
        // }
      });
    },


    formIsValid(){  
      let isValid = true;
      for (let index = 0; index < this.response_form.length; index++) {
        let item = this.response_form[index];
        
        if(item.value == '' || !item.value){
          isValid = false;
          break;
        }
      }


      return isValid;
    },



    formatResponse(value){
      try {
        value.impact_of_digital_transformations.forEach(element => {
          let value = this.response_form.find((val) => val.impact_of_digital_transformation == element.impact_of_digital_transformation);
          if(value){
            this.response_form[this.response_form.indexOf(value)].value = element.status;
          }
        });
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_7_4(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_7_4')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_7_4(){
      return new Promise((resolve, reject) => {
        this.overlay = true;
        this.$store.dispatch('saveReponse_7_4', { responses: this.response_form })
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