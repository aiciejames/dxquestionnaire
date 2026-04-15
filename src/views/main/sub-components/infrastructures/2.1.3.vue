<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.1 Hardware and ICT Equipment
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1" class="mt-4">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <v-card-text>
            <v-simple-table>
              <template v-slot:default>
                <thead>
                  <tr>
                    <th rowspan="2" class="text-left">
                      TYPES
                    </th>
                    <th colspan="2" class="text-center">
                      LOCATION
                    </th>
                  </tr>
                  <tr>
                    <th>
                      IN-HOUSE
                    </th>
                    <th>
                      CO-LOCATED
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                  v-for="(item,index) in response_form" :key="index+Math.random"
                  >
                    <td> {{ item.type }} </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Number of ${item.type} in-house location`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.in_house"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                    </ValidationProvider>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <ValidationProvider v-slot="{ errors }" :name="`Number of ${item.type} co-located location`" rules="required">
                      <v-text-field
                        :error-messages="errors"
                        v-model="item.co_located"
                        solo
                        hide-details="auto"
                        @keypress="numbersOnly"
                      ></v-text-field>
                      </ValidationProvider>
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

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');

export default {
  name: 'Question_2.1.3',

  data() {
    return {
      column: null,
      title: '2.1.3 Number of Servers by Capacity and by Location',
      overlay: false,
      q: 'q_3',

      response_form: [
        {
          type: 'Above 4 TB',
          in_house: '',
          co_located: ''
        },
        {
          type: '2 TB to 4 TB',
          in_house: '',
          co_located: ''
        },
        {
          type: 'Below 2 TB',
          in_house: '',
          co_located: ''
        },
      ]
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
    this.getResponse_2();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_1_2', next: '/client/survey/form/section_2/2_2_1', section: 2 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_2()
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

    numbersOnly(evt) {
      const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      const keyPressed = evt.key;
      if (!keysAllowed.includes(keyPressed)) {
        evt.preventDefault();
      } else {
        return true;
      }
    },


    formatResponse(values){
      try {
      
        let response = values.find((val) => val.question_id == 107);

        if(response){
            response.servers.forEach(element => {
              let item = this.response_form.find((val) => val.type == element.type);
              if(item){
                this.response_form[this.response_form.indexOf(item)].in_house = element.in_house;
                this.response_form[this.response_form.indexOf(item)].co_located = element.co_located;
              }
            });
          }

         
        } catch (error) {
          console.log(error);
        }
    },

    getResponse_2(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_2', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_2(showLoading = true){
      return new Promise((resolve, reject) => {
        
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_2', { responses: this.response_form, q: this.q})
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