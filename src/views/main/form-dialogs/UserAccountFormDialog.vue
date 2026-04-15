<template>
  <div>
    <!-- Add New Account Dialog -->
      <v-dialog
        v-model="form_dialog"
        fullscreen
        hide-overlay
        transition="dialog-bottom-transition"
      >
        <v-card :disabled="is_processing"
        >
          <v-toolbar
            dark
            color="primary"
            class="text-center"
          >
            <v-toolbar-title class="text-capitalize text-center">
              <template v-if="is_editing">
                <v-avatar
                  class="mr-4"
                  size="50"
                  color="transparent"
                >
                  <img :src="selected_user ? selected_user.photo.avatar_url : '#'" alt="User">
                </v-avatar>
                Update Account
              </template>
              <template v-else>
                <v-avatar
                  class="mr-4"
                  size="50"
                  color="transparent"
                >
                  <img :src="selected_user ? selected_user.photo.avatar_url : '#'" alt="User">
                </v-avatar>
                Add New Account
              </template>
            </v-toolbar-title>
            <v-spacer></v-spacer>
            <v-toolbar-items>
              <template v-if="is_editing">
                <v-btn
                  :disabled="!has_changes"
                  dark
                  text
                  @click.stop="showUpdateConfirmation()"
                >
                  Save Changes
                </v-btn>
              </template>
              <template v-else>
                <v-btn
                  :disabled="!has_changes"
                  dark
                  text
                  @click.stop="showAddConfirmation()"
                >
                  Save
                </v-btn>
              </template>
              <v-btn
                icon
                dark
                @click.stop="form_dialog = false"
              >
                <v-icon>mdi-close</v-icon>
              </v-btn>
            </v-toolbar-items>
          </v-toolbar>
          <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }" class="w-100">
            <form @submit.prevent="handleSubmit (showAddConfirmation)">
              <v-list
                three-line
                subheader
              >
              <v-spacer vertical class="my-4"></v-spacer>
              <v-list-item>
                <v-card elevation="1" class="w-100">
                  <v-card-title>
                    <h5><v-icon left>mdi-account</v-icon> Region Information</h5>
                  </v-card-title>
                  <v-card-text>
                    <ValidationProvider v-slot="{ errors }" name="Region" rules="required">
                      <v-autocomplete
                        :readonly="!isSuperAdmin"
                        v-model="profile_form.region"
                        offset-y
                        outlined
                        :items="GET_FORM_DATA && GET_FORM_DATA.regions ? GET_FORM_DATA.regions : []"
                        :error-messages="errors"
                        item-text="region"
                        item-value="region"
                        label="Region *"
                        :clearable="isSuperAdmin"
                      ></v-autocomplete>
                    </ValidationProvider>
                  </v-card-text>
                </v-card>
              </v-list-item>
              <v-spacer vertical class="my-4"></v-spacer>
              <v-list-item>
                <v-card elevation="1" class="w-100">
                  <v-card-title>
                    <h5><v-icon left>mdi-cogs</v-icon> Roles</h5>
                  </v-card-title>
                  <v-card-text>
                    <ValidationProvider v-slot="{ errors }" name="Roles" rules="required">
                      <v-autocomplete
                        :readonly="!isSuperAdmin"
                        multiple
                        chips
                        v-model="profile_form.roles"
                        offset-y
                        outlined
                        :items="ROLES"
                        :error-messages="errors"
                        label="Roles *"
                      >
                      <template v-slot:selection="data">
                        <v-chip
                          :key="JSON.stringify(data.item)"
                          v-bind="data.attrs"
                          :input-value="data.selected"
                          :disabled="data.disabled"
                          @click:close="data.parent.selectItem(data.item)"
                        >
                          <v-avatar
                            class="primary white--text"
                            left
                            v-text="data.item.slice(0, 1).toUpperCase()"
                          ></v-avatar>
                          {{ data.item }}
                          <v-icon
                            right
                            small
                            @click="data.parent.selectItem(data.item)"
                          >
                            $delete
                          </v-icon>
                        </v-chip>
                      </template>
                    </v-autocomplete>
                    </ValidationProvider>
                  </v-card-text>
                </v-card>
              </v-list-item>
              <v-spacer vertical class="my-4"></v-spacer>
              <v-list-item>
                <v-card elevation="1" class="w-100">
                  <v-card-title>
                    <h5><v-icon left>mdi-account</v-icon> Institution Information</h5>
                  </v-card-title>
                  <v-card-text>
                    <ValidationProvider v-slot="{ errors }" name="Institution" rules="required">
                      <v-autocomplete
                        :readonly="!isSuperAdmin && !isSUCAdmin"
                        v-model="profile_form.institution_id"
                        offset-y
                        outlined
                        :items="institutions"
                        :error-messages="errors"
                        item-text="institution_name"
                        item-value="id"
                        label="Institution *"
                        :clearable="isSuperAdmin || isSUCAdmin"
                      ></v-autocomplete>
                    </ValidationProvider>
                  </v-card-text>
                </v-card>
              </v-list-item>
              <v-spacer vertical class="my-4"></v-spacer>
              <v-list-item>
                <v-card elevation="1" class="w-100">
                  <v-card-title>
                    <h5><v-icon left>mdi-account</v-icon> Account Status</h5>
                  </v-card-title>
                  <v-card-text>
                    <ValidationProvider v-slot="{ errors }" name="Account Status" rules="required">
                      <v-autocomplete
                        :readonly="!(isSuperAdmin || isSUCAdmin || isCHEDROAdmin)"
                        v-model="profile_form.account_status"
                        offset-y
                        outlined
                        :items="GET_FORM_DATA && GET_FORM_DATA.account_statuses ? GET_FORM_DATA.account_statuses.map((val) => val.status) : []"
                        :error-messages="errors"
                        label="Account Status *"
                        clearable
                      >
                      <template v-slot:selection="data">
                      <v-chip
                          :key="JSON.stringify(data.item)"
                          v-bind="data.attrs"
                          :input-value="data.selected"
                          :disabled="data.disabled"
                          @click:close="data.parent.selectItem(data.item)"
                        >
                          <v-avatar
                            :color="data.item.toLowerCase() == 'pending' ? 'yellow' : (data.item.toLowerCase() == 'deactivated' ? 'accent' : 'green' )"
                            class="white--text"
                            left
                            v-text="data.item.slice(0, 1).toUpperCase()"
                          ></v-avatar>
                          {{ data.item }}
                          <v-icon
                            right
                            small
                            @click="data.parent.selectItem(data.item)"
                          >
                            $delete
                          </v-icon>
                        </v-chip>
                      </template>
                      </v-autocomplete>
                    </ValidationProvider>
                  </v-card-text>
                </v-card>
              </v-list-item>

              <v-spacer vertical class="my-4"></v-spacer>
              <v-list-item>
                <v-card elevation="1" class="w-100">
                  <v-card-title>
                    <h5><v-icon left>mdi-account</v-icon> Basic Personal Information</h5>
                  </v-card-title>
                  <v-card-text>
                    <v-row>
                      <v-col cols="12" lg="4" md="6">
                        <ValidationProvider v-slot="{ errors }" name="First Name" rules="required|max:150">
                          <v-text-field
                            label="First Name *"
                            outlined
                            v-model="profile_form.first_name"
                            :error-messages="errors"
                          ></v-text-field>
                        </ValidationProvider>
                      </v-col>
                      <v-col cols="12" lg="4" md="6">
                        <v-text-field
                          label="Middle Name"
                          outlined
                          v-model="profile_form.middle_name"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" lg="4" md="6">
                        <ValidationProvider v-slot="{ errors }" name="Last Name" rules="required|max:150">
                          <v-text-field
                            label="Last Name *"
                            outlined
                            v-model="profile_form.last_name"
                            :error-messages="errors"
                          ></v-text-field>
                        </ValidationProvider>
                      </v-col>
                      <v-col cols="12" lg="4" md="6">
                        <v-text-field
                          label="Extension Name"
                          outlined
                          v-model="profile_form.extension_name"
                        ></v-text-field>
                      </v-col>
                      <v-col cols="12" lg="4" md="6">
                        <ValidationProvider v-slot="{ errors }" name="Designation" rules="required|max:150">
                        <v-text-field
                          :error-messages="errors"
                          label="Designation *"
                          outlined
                          v-model="profile_form.designation"
                        ></v-text-field>
                      </ValidationProvider>
                      </v-col>
                    </v-row>
                  </v-card-text>
                </v-card>
              </v-list-item>
              <v-list-item>
                <v-list-item-content>
                  <v-row>
                    <v-col
                      class="text-center"
                      cols="12" sm="12" md="12"
                    >
                    <template v-if="is_editing">
                      <v-btn block large :loading="is_processing" :disabled="is_processing||!has_changes" color="primary" @click="showUpdateConfirmation">Save Changes<v-icon right>mdi-content-save-outline</v-icon></v-btn>
                    </template>
                    <template v-else>
                      <v-btn block large :loading="is_processing" :disabled="is_processing||!has_changes" color="primary" @click="showAddConfirmation">Save <v-icon right>mdi-content-save-outline</v-icon></v-btn>
                    </template>
                    </v-col>
                  </v-row>
                </v-list-item-content>
              </v-list-item>
              </v-list>
            </form>
          </ValidationObserver>
        </v-card>
      </v-dialog>
    <!-- Add New Account Dialog Ends  -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="450" persistent>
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
          <v-btn color="primary" type="submit" @click="submitForm()" :loading="is_processing" :disabled="is_processing">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->
  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
import { extend, setInteractionMode, } from "vee-validate";
import { required, max, min, confirmed, digits } from "vee-validate/dist/rules";

setInteractionMode('eager')

extend('required', {
  ...required,
  message: '{_field_} can not be empty',
})

extend('digits', {
  ...required
})

extend('max', {
  ...max,
  message: '{_field_} may not be greater than {length} characters',
})

extend('confirmed', {
  ...confirmed,
  message: 'The {_field_} field does not match',
})

extend('min', {
  ...min,
  message: '{_field_} may not be less than {length} characters',
})

export default {
  name: 'UserAccountFormDialog',

  data() {
    return {
      form_dialog: false,
      is_processing: false,
      is_editing: false,

      profile_form: {
        id: '',
        region: '',
        institution_id: '',
        designation: '',
        last_name: '',
        first_name: '',
        middle_name: '',
        extension_name: '',
        roles: [],
        account_status: null,
      },

      default_form: {
        id: '',
        region: '',
        institution_id: '',
        designation: '',
        last_name: '',
        first_name: '',
        middle_name: '',
        extension_name: '',
        roles: [],
        account_status: null,
      },

      selected_user: null,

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

  created() {
    this.activateEventListener();
  },

  computed: {
    GET_FORM_DATA() {
      return this.$store.getters.GET_FORM_DATA;
    },

    institutions(){
      if(this.isSUCAdmin){
        let region = this.GET_FORM_DATA.regions.find((val) => val.region == this.selected_user.region);
  
        if(this.GET_FORM_DATA && this.GET_FORM_DATA.institutions){
          let institutions = this.GET_FORM_DATA.institutions.filter((val) => val.region_id == region.id);
          let current_institution = institutions.find((val) => val.id == this.selected_user.institution_id);
          let base_text = null;
  
          if(current_institution && current_institution.institution_name.includes('-')){
            base_text = current_institution.institution_name.split('-').length ? current_institution.institution_name.split('-')[0] : null;
            if(base_text){
              institutions = institutions.filter((val) => val.institution_name.includes(base_text.trim()));
            }
          }
          else{
            institutions = institutions.filter((val) => val.institution_name.includes(current_institution.institution_name));
          }
          
          return institutions;
        }
  
        return [];
      }
      else{
        if(this.GET_FORM_DATA && this.GET_FORM_DATA.institutions){
          return this.GET_FORM_DATA.institutions;
        }

        return [];
      }

    },
    
    ROLES(){
      if(this.GET_FORM_DATA && this.GET_FORM_DATA.roles){
        return this.GET_FORM_DATA.roles.map((val) => val.name);
      }
      return [];
    },

    has_changes(){
      if(JSON.stringify(this.default_form) !== JSON.stringify(this.profile_form)){
        return true;
      }

      return false;
    },

    user_roles(){
      let user = this.$store.getters.GET_USER;
      let user_roles = [];
      if(user && user.user_roles && user.user_roles.length){
        user_roles = user.user_roles;
      }

      return user_roles;
    },

    isSuperAdmin(){
      return this.user_roles.includes('SUPER ADMIN');
    },

    isSUCAdmin(){
      return this.user_roles.includes('SUC ADMIN');
    },

    isSUCDataProvider(){
      return this.user_roles.includes('SUC DATA PROVIDER');
    },

    isCHEDROAdmin(){
      return this.user_roles.includes('CHED RO ADMIN');
    },
  },

  methods: {
    activateEventListener(){
      EventBus.$on('addUserAccount', () => {
        this.form_dialog = true;
        this.is_editing = false;
        this.profile_form = Object.assign({}, this.default_form);
      })
      .$on('editUser', (item) => {
        this.$store.dispatch('getFormData');
        this.selected_user = item;
        this.is_editing = true;
        this.cleanFormData(item);
        this.form_dialog = true;
      })
    },

    showUpdateConfirmation(){
      this.$refs.formObserver.validate().then((val) => {
        if(val){
          this.confirmation_dialog.show = true;
          this.confirmation_dialog.color = 'primary';
          this.confirmation_dialog.action = 'account_update';
          this.confirmation_dialog.message = `Are you sure you want to <strong class='primary--text'>update</strong> the account of <strong class='primary--text'>${this.selected_user.profile.full_name}</strong> ?`;
        }
      });
    },

    cleanFormData(val){
      this.profile_form.account_status = val.account_status.status;
      this.profile_form.id = val.id;
      this.profile_form.region = val.region;
      this.profile_form.institution_id = val.institution_id;
      this.profile_form.designation = val.profile.designation;
      this.profile_form.last_name = val.profile.last_name;
      this.profile_form.first_name = val.profile.first_name;
      this.profile_form.middle_name = val.profile.middle_name;
      this.profile_form.extension_name = val.profile.extension_name;
      this.profile_form.roles = val.roles.length ? val.roles.map((val) => val.name) : [];
      this.default_form = Object.assign({}, this.profile_form);

    },

    resetForm(){
      this.profile_form = Object.assign({}, this.default_form);
    },


    resetConfirmationDialog(){
      this.confirmation_dialog.icon = 'mdi-alert-circle';
      this.confirmation_dialog.show = false;
      this.confirmation_dialog.message = '';
      this.confirmation_dialog.title = 'Confirmation';
      this.confirmation_dialog.action = null;
      this.confirmation_dialog.color = 'primary';
    },

    submitForm(){
      if(this.confirmation_dialog.action == 'account_update'){
          this.is_processing = true; 
          this.profile_form.password = this.password;
          this.$store.dispatch('updateUserAccount', this.profile_form)
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Updated successfully.`});
            this.resetForm();
            this.$refs.formObserver.reset();
            this.form_dialog = false;
            this.$emit('updateTableRow', response.data.user);
          })
          .catch((error) => {
            this.resetConfirmationDialog();
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(error.response.status && error.response.status == 422){
              this.confirmation_dialog.show  = false;
              
              if(error.response.data.errors.institution_id !== undefined){
                  this.$refs.formObserver.setErrors({
                    "Institution": error.response.data.errors.institution_id
                  });
              }
              if(error.response.data.errors.designation !== undefined){
                  this.$refs.formObserver.setErrors({
                    "Designation": error.response.data.errors.designation
                  });
              }
              if(error.response.data.errors.last_name !== undefined){
                  this.$refs.formObserver.setErrors({
                    "Last Name": error.response.data.errors.last_name
                  });
              }
              if(error.response.data.errors.first_name !== undefined){
                  this.$refs.formObserver.setErrors({
                    "First Name": error.response.data.errors.first_name
                  });
              }

              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Some fields may be required or there are invalid inputs... Please review...`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `The system cannot process your request right now! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `The system cannot process your request right now! Please try again later or contact the system administrator for support`});
            }
          })
      }
    },
  },
};
</script>

<style lang="scss" scoped>

</style>