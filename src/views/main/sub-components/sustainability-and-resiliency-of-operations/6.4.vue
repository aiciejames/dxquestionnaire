<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
      <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="overlay||isClosed">
      <v-card-text>
        <p class="subtitle-1 pb-0">
          {{ subtitle }}
        </p>
        <v-card-text class="pt-0">
          <p class="subtitle-1 pt-0" >
            Estimate the share of personnel classified as beginner, proficient and mature in terms of digital competencies
          </p>
          <v-alert type="info">
            <v-icon>mdi-arrow-right-bold</v-icon> <strong>Mature</strong> (Enormous digital experience, operates with deep understanding and has great flexibility)<br>
            <v-icon>mdi-arrow-right-bold</v-icon> <strong>Proficient</strong> (Digitally capable, flexible, increased accuracy but needs deep understanding) <br>
            <v-icon>mdi-arrow-right-bold</v-icon> <strong>Beginner</strong> (Limited digital experience, little understanding of digital context and with limited skills)
          </v-alert>
          <v-simple-table fixed-header height="800px">
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left text-uppercase" rowspan="2">
                    Competencies
                  </th>
                  <th colspan="3" class="text-center text-uppercase">
                    Teaching
                  </th>
                  <th colspan="3" class="text-center text-uppercase">
                    Non-Teaching
                  </th>
                </tr>
                <tr>
                  <th class="text-center text-uppercase">
                    Beginner
                  </th>
                  <th class="text-center text-uppercase">
                    Proficient
                  </th>
                  <th class="text-center text-uppercase">
                    Mature
                  </th>
                  <th class="text-center text-uppercase">
                    Beginner
                  </th>
                  <th class="text-center text-uppercase">
                    Proficient
                  </th>
                  <th class="text-center text-uppercase">
                    Mature
                  </th>
                </tr>
              </thead>
              <tbody>
                <template
                v-for="(item,index) in response_form"
                >

                  <template v-if="item.main">
                    <tr :key="index+Math.random">                
                        <td colspan="10" class="font-weight-bold px-0">
                          <v-alert
                            border="left"
                            color="indigo"
                            dark
                            class="ma-0"
                          >
                            {{ item.main }}
                          </v-alert>
                        </td>
                      </tr>
                  </template>

                  <template>
                    <tr
                      v-for="(sub_item) in item.competencies" :key="sub_item.competency"
                      >
                        <td>{{ sub_item.competency }}</td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.teaching"
                              class="align-center justify-center"
                              label=""
                              value="Beginner"
                            ></v-checkbox>
                          </div>
                        </td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.teaching"
                              class="align-center justify-center"
                              label=""
                              value="Proficient"
                            ></v-checkbox>
                          </div>
                        </td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.teaching"
                              class="align-center justify-center"
                              label=""
                              value="Mature"
                            ></v-checkbox>
                          </div>
                        </td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.non_teaching"
                              class="align-center justify-center"
                              label=""
                              value="Beginner"
                            ></v-checkbox>
                          </div>
                        </td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.non_teaching"
                              class="align-center justify-center"
                              label=""
                              value="Proficient"
                            ></v-checkbox>
                          </div>
                        </td>
                        <td class="text-center text-align-center pa-2">
                          <div class="d-md-flex justify-center align-center">
                            <v-checkbox
                              v-model="sub_item.non_teaching"
                              class="align-center justify-center"
                              label=""
                              value="Mature"
                            ></v-checkbox>
                          </div>
                        </td>
                      </tr>
                  </template>
                </template>
              </tbody>
            </template>
          </v-simple-table>
        </v-card-text>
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
export default {
  name: 'Question_6_4',

  data() {
    return {
      column: null,
      title: '6.4 Inventory of Personnel Competencies',
      subtitle: '',

      previous: '/client/survey/form/section_6/3',
      next: '/client/survey/form/section_6/5',
      overlay: false,

      response_form: [
        {
          main: '1. Information and Data Literacy',
          competencies: [
            {
            competency: '1.1 Browsing, searching and filtering data, information and digital content',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '1.2 Evaluating data, information and digital content',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '1.3 Managing data, information and digital content',
            teaching: null,
            non_teaching: null,
            },
          ]
        },
        {
          main: '2. Communication and collaboration',
          competencies: [
            {
            competency: '2.1 Interacting through digital technologies',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '2.2 Sharing through digital technologies',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '2.3 Engaging in citizenship through digital technologies',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '2.4 Collaborating through digital technologies',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '2.5 Netiquette',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '2.6 Managing digital identity',
            teaching: null,
            non_teaching: null,
            },
          ]
        },
        {
          main: '3. Digital content creation',
          competencies: [
            {
            competency: '3.1 Developing digital content',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '3.2 Integrating and re-elaborating digital content',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '3.3 Copyright and licenses',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '3.4 Programming',
            teaching: null,
            non_teaching: null,
            },
          ]
        },
        {
          main: '4. Safety',
          competencies: [
            {
            competency: '4.1 Protecting devices',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '4.2 Protecting personal data and privacy',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '4.3 Protecting health and well-being',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '4.4 Protecting the environment',
            teaching: null,
            non_teaching: null,
            },
          ]
        },
        {
          main: '5. Problem solving',
          competencies: [
            {
            competency: '5.1 Solving technical problems',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '5.2 Identifying needs and technological responses',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '5.3 Creatively using digital technologies',
            teaching: null,
            non_teaching: null,
            },
            {
            competency: '5.4 Identifying digital competence gaps',
            teaching: null,
            non_teaching: null,
            },
          ]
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

      q: 'q_4',
      form_is_valid: true,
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

        
  beforeDestroy() {
    EventBus.$off('validateForm');
  },


  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },


  created() {
    this.getResponse_6();
  },

  watch: {
    response_form: {
      deep: true,
      handler() {
        this.saveReponse_6();
      },
    },
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 6 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {        
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //       if(res){
        //         this.saveReponse_6(true)
        //         .then(() => {
        //           this.$router.push(val);
        //         })
        //       }
        //     })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please review the input(s) of the following:<br> <ul>';

        //     for (let index = 0; index < this.response_form.length; index++) {
        //       let item = this.response_form[index];
        //       let main = item.main;

        //       for (let index_2 = 0; index_2 < item.competencies.length; index_2++) {
        //         let competency = item.competencies[index_2];
        //         if((!competency.non_teaching || competency.non_teaching == '') || (!competency.teaching || competency.teaching == '')){
        //           message += `<li>${competency.competency}</li>`;
        //         }
        //       }
        //     }
            
        //     message += '</ul>';

        //     this.confirmation_dialog.title = 'Field(s) are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `${message}`;
        //   }
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },


    formIsValid(){  
      this.form_is_valid = true;
      for (let index = 0; index < this.response_form.length; index++) {
        let item = this.response_form[index];

        for (let index_2 = 0; index_2 < item.competencies.length; index_2++) {
          let competency = item.competencies[index_2];
          if((!competency.non_teaching || competency.non_teaching == '') || (!competency.teaching || competency.teaching == '')){
            this.form_is_valid = false;
            break;
          }
        }
      }


      return this.form_is_valid;
    },

    formatResponse(value){
      try {

        for (let index = 0; index < value.competencies.length; index++) {
          const element = value.competencies[index];
          
          for (let index_2 = 0; index_2 < this.response_form.length; index_2++) {
            const element_2 = this.response_form[index_2];
            if(element.category == element_2.main){

              for (let index_3 = 0; index_3 < element_2.competencies.length; index_3++) {
                let element_3 = element_2.competencies[index_3];
             
                if(element_3.competency == element.competency){
                  this.response_form[index_2].competencies[index_3].teaching = element.teaching;
                  this.response_form[index_2].competencies[index_3].non_teaching = element.non_teaching;
                }
              }
            }
          }
        }

      } catch (error) {
        console.log(error);
      }
    },


    getResponse_6(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_6', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_6(showLoading = true){
      return new Promise((resolve, reject) => {
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_6', { responses: this.response_form, q: this.q })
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