<template>
  <div>
    <!-- New Levelling Dialog -->
    <v-dialog v-model="dialog" max-width="450" persistent>
      <v-card>
        <v-toolbar color="primary" dark>
          <v-icon left>
            mdi-plus-circle
          </v-icon>
          Add New SUC Levelling
        </v-toolbar>
        <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }">
        <v-form @submit.prevent="handleSubmit(saveNewLevelling)">
        <v-card-text class="pb-0">
          <v-row>
            <v-col
                cols="12" sm="12" md="12" lg="12"
              >
              <ValidationProvider v-slot="{ errors }" name="SUC Levelling" rules="required">
                <v-text-field
                  label="SUC Levelling *"
                  v-model="form.levelling"
                  clearable
                  :error-messages="errors"
                  prepend-icon="mdi-pencil"
                ></v-text-field>
              </ValidationProvider>
            </v-col>
          </v-row>
        </v-card-text>
        </v-form>
        </ValidationObserver>
        <v-card-actions class="px-5 pb-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="dialog = false;"  text>Cancel</v-btn>
          <v-btn color="primary" type="submit" :loading="is_processing" :disabled="is_processing" @click="saveNewLevelling()">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- New Levelling Dialog Ends -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="450" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="pa-5">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="px-5 pb-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="confirmation_dialog.show = false" text>Cancel</v-btn>
          <v-btn color="primary" type="submit" @click="submitForm()" :loading="is_processing" :disabled="is_processing">Yes</v-btn>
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
  name: 'SUCLevellingDialog',

  data() {
    return {

      dialog: false,

      form: {
        levelling: '',
      },
      default_form: {
        levelling: '',
      },

      is_processing: false,

      /** Confirmation Dialog */
      confirmation_dialog: {
        icon: 'mdi-alert-circle',
        show: false,
        message: '',
        title: '',
        action: null,
        color: 'primary'
      },
      /** Confirmation Dialog Ends */
    };
  },

  created() {
    this.activateEventListener();
  },

  methods: {
    activateEventListener(){
      EventBus.$on('showSUCLevellingFormDialog', () => {
        this.dialog = true;
      })
    },


    saveNewLevelling(){
      this.$refs.formObserver.validate().then((res) => {
        if(res){
          this.showSaveDataConfirmation();
        }
      });
    },

    showSaveDataConfirmation(){
        this.confirmation_dialog.show  = true;
        this.confirmation_dialog.color  = 'primary';
        this.confirmation_dialog.title = 'Confirmation';
        this.confirmation_dialog.action = 'save_new_data';
        this.confirmation_dialog.message = `
        Are you sure you want to add <strong> ${ this.form.levelling } </strong>?
        <br>
        `;
    },

    getFormData(){
      this.$store.dispatch('getFormData')
    },

    submitForm(){
      if(this.confirmation_dialog.action == 'save_new_data'){
        this.resetConfirmationDialog();
          this.is_processing = true; 
          this.$store.dispatch('saveSUCLevelling', this.form)
          .then((response) => {
            this.getFormData();
            this.dialog = false;
            this.is_processing = false;
            EventBus.$emit('setNewLevelling', response.data);
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Data has been saved successfully.`});
            this.resetForm();
          })
          .catch((error) => {
            this.is_processing = false;      
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(error.response.status && error.response.status == 422){
              if(error.response.data.errors && error.response.data.errors.levelling !== undefined){
                this.$refs.formObserver.setErrors({
                  "SUC Levelling": error.response.data.errors.levelling
                });
              }
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while saving data! Please try again later or  check your internet connection. If unsolved, contact the system administrator for support`});
            }
          })
        }
    },


    resetConfirmationDialog(){
      this.confirmation_dialog.show = false;
      this.confirmation_dialog.message = '';
      this.confirmation_dialog.title = '';
      this.confirmation_dialog.action = null;
    },


    resetForm(){
      this.is_processing = false;
      this.form.levelling = "";
      this.$refs.formObserver.reset();
    },
  },
};
</script>

<style lang="scss" scoped>

</style>