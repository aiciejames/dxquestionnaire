<template>
  <div>
    <v-form :disabled="isClosed">
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          Does your institution have cultural shifts by progressing toward shared institutional goals, emphasizing change management, and increasing in agility and flexibility to meet rapidly changing needs?
        </p>
        <v-radio-group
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
      </v-card-text>
    </v-card>

    <v-card elevation="1" class="mt-4">
      <v-card-text>
        <p class="subtitle-1"> 
          Are 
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
                    <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> IT leaders </a>
                  </template>
                  <span>Click to view definition/examples</span>
                </v-tooltip>
              </template>

              <v-card color="blue lighten-3">
                <v-card-text>
                  <p class="mb-0">
                    IT Leaders refer to Senior Executives / Top-Level Personnel / Administrators / Decision Makers who are responsible for the information technology infrastructure and applications that enable and drive the overarching strategies and goals of the institution  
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
          in your institution adopting innovative practices and technologies and strategically implementing those practices and technologies to support new institutional directions?  
        </p>
        <v-radio-group
          column
          v-model="response_form.question_2"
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
      </v-card-text>
    </v-card>
    </v-form>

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
  name: 'Question_13',

  data() {
    return {
      previous: '/client/survey/form/12',
      next: '',

      title: '1.13 Cultural Shifts',
      subtitle: 'Is your institution having cultural shifts by progressing toward shared institutional goals, emphasizing change management, and increasing in agility and flexibility to meet rapidly changing needs?',
      title_2: 'Cultural Shifts',
      subtitle_2: 'Are IT leaders in your institution adopting innovative practices and technologies and strategically implementing those practices and technologies to support new institutional directions?',
      dialog_menu: false,

      overlay: false,
      response_form: {
        question: null,
        question_2: null,
      },
    };
  },

  computed: {
    respondedQuestion(){
      if(this.response_form.question){
        return true;
      }

      return false;
    },

    respondedQuestion2(){
      if(this.response_form.question_2){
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
        this.saveReponse_1_13(true);
      },
    },
  },

  mounted() {
    this.setNavigationButtons();
  },

  created() {
    this.getResponse_1_13();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },


    formatResponse(value){
      try {
        this.response_form.question = value.find((val) => val.question_id == 21).answer;
        this.response_form.question_2 = value.find((val) => val.question_id == 22).answer;
      } catch (error) {
        console.log(error);
      }
    },


    getResponse_1_13(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_13')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_13(showLoading = false){
      this.overlay = showLoading;
      this.$store.dispatch('saveReponse_1_13', this.response_form)
      .then((response) => {
        this.overlay = false;
      })
      .catch(() => {
        this.overlay = false;
        EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while saving your response! Please try again later`});
      })
    }
  },
};
</script>

<style lang="scss" scoped>

</style>