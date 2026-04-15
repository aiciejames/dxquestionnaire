
<template>
  <v-container fluid class="down-top-padding">
    <v-row>
      <v-col cols="12" sm="12" lg="12" class="pa-0">
        <v-card flat class="mb-7 w-100">
          <v-card-text class="pa-5">
            <div class="d-flex align-center">
              <v-icon medium left class="mt-n1">mdi-account-group</v-icon>
              <h3 class="title font-weight-regular">User Accounts</h3>
            </div>
              <v-data-table
                :headers="headers"
                :items="users"
                :loading="loading"
                class="contact-listing-app"
                loading-text="Loading Data... Please wait..."
                :search="search"
                v-model="selected"
                show-select
              >
                <template v-slot:top>
                  <v-row >
                    <v-col cols="12" sm="12" md="4" lg="4">
                      <v-text-field
                        v-model="search"
                        append-icon="mdi-magnify"
                        label="Search User..."
                        background-color="transparent"
                        solo
                        hide-details
                      ></v-text-field>
                    </v-col>
                  </v-row>
                  <v-row>
                    <v-col cols="12" md="12" lg="12" sm="12" class="pt-0 pb-4">
                        <div class="d-flex flex-wrap align-center">
                          <template v-if="selected.length">
                            <h4>Total selected: <strong color="primary">{{ selected.length }}</strong></h4>
                          </template>
                          <v-toolbar dense flat>
                            <v-tooltip top>
                            <template v-slot:activator="{ attrs, on }">
                              <v-btn icon v-bind="attrs" v-on="on" @click="initialize()" :loading="loading" :disabled="loading">
                                <v-icon button >
                                  mdi-refresh
                                </v-icon>
                              </v-btn>  
                            </template>
                            <span>Reload Data</span>
                          </v-tooltip>
                            <div class="mx-1"></div>
                            <v-tooltip top>
                              <template v-slot:activator="{ attrs, on }">
                                <v-btn icon v-bind="attrs" v-on="on" :disabled="!selected.length" @click="bulkApprove()">
                                  <v-icon button >
                                    mdi-thumb-up
                                  </v-icon>
                                </v-btn>
                              </template>
                              <span>{{ selected.length > 1 ? 'Approve Accounts' : 'Approve Account' }}</span>
                            </v-tooltip>
                            <div class="mx-1"></div>
                            <v-tooltip top>
                              <template v-slot:activator="{ attrs, on }">
                                <v-btn icon v-bind="attrs" v-on="on" :disabled="!selected.length" @click="bulkDisapprove()">
                                  <v-icon button >
                                    mdi-thumb-down
                                  </v-icon>
                                </v-btn>
                              </template>
                              <span>{{ selected.length > 1 ? 'Disapprove Accounts' : 'Disapprove Account' }}</span>
                            </v-tooltip>
                            <div class="mx-1"></div>
                            <v-tooltip top>
                              <template v-slot:activator="{ attrs, on }">
                                <v-btn icon v-bind="attrs" v-on="on" :disabled="!selected.length" @click="bulkDeactivate()">
                                  <v-icon button >
                                    mdi-account-off
                                  </v-icon>
                                </v-btn>
                              </template>
                              <span> {{ selected.length > 1 ? 'Deactivate Accounts' : 'Deactivate Account' }} </span>
                            </v-tooltip>
                          </v-toolbar>
                        </div>
                    </v-col>
                  </v-row>
                </template>

  
                <template v-slot:item.user_info="{ item }">
                  <div class="d-flex align-center">
                    <div>
                      <template v-if="today(item.created_at)">
                        <v-badge
                          color="green"
                          content="New"
                          overlap
                          bordered
                          left
                        >
                          <v-avatar
                            size="45px"
                            style="background-color: transparent!important;border: 1px solid gray!important;"
                          >
                            <img :src="item.photo && item.photo.avatar_url ? item.photo.avatar_url : require('@/assets/images/users/user-male.png')" alt="User Photo">
                          </v-avatar>
                        </v-badge>
                      </template>
                      <template v-else>
                        <template v-if="AUTH_USER.email === item.email">
                            <v-badge
                              color="secondary"
                              content="You"
                              overlap
                              bordered
                              left
                            >
                              <v-avatar
                                size="45px"
                                style="background-color: transparent!important;border: 1px solid gray!important;"
                              >
                                <img :src="item.photo && item.photo.avatar_url ? item.photo.avatar_url : require('@/assets/images/users/user-male.png')" alt="User Photo">
                              </v-avatar>
                            </v-badge>
                          </template>
                          <template v-else>
                            <v-avatar
                              size="45px"
                              style="background-color: transparent!important;border: 1px solid gray!important;"
                            >
                              <img :src="item.photo && item.photo.avatar_url ? item.photo.avatar_url : require('@/assets/images/users/user-male.png')" alt="User Photo">
                            </v-avatar>
                        </template>
                      </template>
                    </div>

                    <div class="ml-5">
                      <h4>{{ item.user_info }}</h4>
                      <span class="subtitle-2 d-block font-weight-regular">{{
                        item.email
                      }}</span>
                    </div>
                  </div>
                </template>
                <template v-slot:item.institution_name="{ item }" class="text-center">
                  <p style="margin-bottom: 0 !important;" class="body-2 font-weight-bold">
                    {{ item.institution_name }}
                  </p>
                </template>
                <template v-slot:item.region="{ item }" class="text-center">
                  <p style="margin-bottom: 0 !important; white-space: nowrap !important;" color="grey" class="body-2">
                    {{ item.profile && item.profile.region ? item.profile.region.region : '' }}
                  </p>
                </template>
                <template v-slot:item.assigned_domains="{item}" class="text-center">
                  <template v-if="item.domains.length > 0">
                    <v-chip v-for="(domain, index) in item.domains" :key="index" color="primary" text-color="white" class="my-1 mx-1"
                      close
                      @click:close="showRemoveDomainConfirmation(domain, item)"
                    >
                    <v-avatar
                      dark
                      class="grey lighten-4"
                      left
                    >
                      <v-icon color="grey" small>mdi-cog</v-icon>
                    </v-avatar>
                    <p style="font-size: 11px !important; margin-bottom: 0 !important;">
                      {{ domain.name }}
                    </p>
                    </v-chip>

                    <v-btn x-small fab @click="showAddDomainFormDialog(item)"
                      :disabled="item.account_status.status.toLowerCase() == 'pending' || item.account_status.status.toLowerCase() == 'disapproved' || item.account_status.status.toLowerCase() == 'deactivated' || item.roles.map((val) => val.name ).includes('SUPER ADMIN') || item.roles.map((val) => val.name ).includes('CHED RO ADMIN')"
                    >
                      <v-icon>mdi-plus</v-icon>
                    </v-btn>
                  </template>
                  <template v-else>
                    <v-btn @click="showAddDomainFormDialog(item)" small
                      :disabled="item.account_status.status.toLowerCase() == 'pending' || item.account_status.status.toLowerCase() == 'disapproved' || item.account_status.status.toLowerCase() == 'deactivated' || item.roles.map((val) => val.name ).includes('SUPER ADMIN') || item.roles.map((val) => val.name ).includes('CHED RO ADMIN')"
                    >
                      Add <v-icon right>mdi-plus</v-icon>
                    </v-btn>
                  </template>
                </template>
                <template v-slot:item.roles="{ item }" style="text-align:center !important;">
                  <template v-if="item.user_roles.length">
                    <v-chip v-for="(role, index) in item.user_roles" :key="index" color="primary" text-color="white" class="my-1 mx-1"
                    >
                    <v-avatar
                      class="green white--text"
                      left
                      v-text="role.slice(0, 1).toUpperCase()"
                    ></v-avatar>
                    <p style="font-size: 11px !important; margin-bottom: 0 !important;">
                      {{ role }}
                    </p>
                    </v-chip>
                  </template>
                </template>
                <template v-slot:item.status="{ item }" class="text-center">
                  <template v-if="item.status && item.status.toLowerCase() == 'active'">
                    <v-chip color="green lighten-1" label text-color="white" small>
                      <p style="font-size: 11px !important; margin-bottom: 0 !important;">
                        {{ item.status }}
                      </p>
                    </v-chip>
                  </template>
                  <template v-else>
                    <v-chip color="red lighten-1" label text-color="black" small>
                      <p style="font-size: 11px !important; margin-bottom: 0 !important;">
                        {{ item.status }}
                      </p>
                    </v-chip>
                  </template>
                </template>
                <template v-slot:item.created_at="{ item }" class="text-center">
                  <p style="font-size: 11px !important; margin-bottom: 0 !important;">
                    {{ item.created_at|regularDateWithTime }}
                  </p>
                </template>
                <template v-slot:item.action="{ item }" class="text-center">
                  <div class="d-flex flex-center flex-nowrap">
                    <template v-if="item.account_status && (item.account_status.status.toLowerCase() == 'pending' || item.account_status.status.toLowerCase() == 'disapproved' )">
                      <span class="mx-1"></span>
                      <v-tooltip left color="primary">
                        <template v-slot:activator="{ on, attrs }">
                          <v-btn class="text-capitalize" v-bind="attrs" v-on="on" @click="showApproveConfirmation(item)" small>
                            Approve
                            <v-icon small class="green--text"
                             right>mdi-thumb-up</v-icon>
                          </v-btn>
                        </template>
                        <span>Approve Account</span>
                      </v-tooltip>
                    </template>
                    <template v-if="item.account_status && item.account_status.status.toLowerCase() == 'pending'">
                      <span class="mx-1"></span>
                      <v-tooltip left color="primary">
                        <template v-slot:activator="{ on, attrs }">
                          <v-btn class="text-capitalize" v-bind="attrs" v-on="on" @click="showDisapproveConfirmation(item)" small>
                            Disapprove
                            <v-icon small class="accent--text"
                            right>mdi-thumb-down</v-icon>
                          </v-btn>
                        </template>
                        <span>Disapprove Account</span>
                      </v-tooltip>
                    </template>

                  <template v-if="(!item.roles.map((val) => val.name ).includes('SUPER ADMIN') && !isSuperAdmin) || isSuperAdmin">

                      <template v-if="item.account_status && item.account_status.status.toLowerCase() == 'active'">
                        <span class="mx-1"></span>
                        <v-tooltip left color="primary">
                          <template v-slot:activator="{ on, attrs }">
                            <v-btn class="text-capitalize" v-bind="attrs" v-on="on" @click="showEditForm(item)" small>
                              Edit
                              <v-icon small class="primary--text"
                                right>mdi-account-edit</v-icon>
                            </v-btn>
                          </template>
                          <span>Edit</span>
                        </v-tooltip>
                      </template>

                      <template v-if="item.account_status && item.account_status.status.toLowerCase() == 'active'">
                        <span class="mx-1"></span>
                        <v-tooltip left color="primary">
                          <template v-slot:activator="{ on, attrs }">
                          <v-btn class="text-capitalize" v-bind="attrs" v-on="on" @click="showDeactivateConfirmation(item)" small>
                            Deactivate
                            <v-icon small class="red--text"
                            right>mdi-account-cancel</v-icon>
                          </v-btn>
                          </template>
                          <span>Deactivate Account</span>
                        </v-tooltip>
                      </template>
                      <template v-else-if="item.account_status && item.account_status.status.toLowerCase() == 'deactivated'">
                        <span class="mx-1"></span>
                        <v-tooltip left color="primary">
                          <template v-slot:activator="{ on, attrs }">
                            <v-btn class="text-capitalize" v-bind="attrs" v-on="on" @click="showActivateConfirmation(item)" small>
                              Activate
                              <v-icon small class="green--text"
                              right>mdi-account-check</v-icon>
                            </v-btn>
                          </template>
                          <span>Activate Account</span>
                        </v-tooltip>
                      </template>
                    </template>
                  </div>
                </template>
              </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="550" persistent>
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

    <v-dialog
        transition="dialog-bottom-transition"
        max-width="600"
        v-model="dialog_domains"
        persistent
      >
        <v-card>
        <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }">
          <form @submit.prevent="handleSubmit (showAddConfirmation)">
          <v-toolbar
            color="primary"
            dark
          ><v-icon left>mdi-cogs</v-icon>Domain Assignment</v-toolbar>
          <v-card-text class="px-5 pt-8">
            <v-text-field :value="selected_user && selected_user.profile ? selected_user.profile.full_name : null"
              solo
              readonly
              prepend-inner-icon="mdi-account"
            >

            </v-text-field>

            <ValidationProvider v-slot="{ errors }" name="Domains" rules="required">
              <v-autocomplete
                multiple
                chips
                v-model="form.domains"
                offset-y
                outlined
                :items="DOMAINS"
                :error-messages="errors"
                label="Domains *"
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
          <v-card-actions class="justify-end px-4 pb-4">
            <v-btn
              text
              @click="dialog_domains = false"
            >
            Cancel
            </v-btn>
            <v-btn
              class="primary"
              @click="showAssignConfirmation()"
            >Assign</v-btn>
          </v-card-actions>
          </form>
        </ValidationObserver>
        </v-card>
      </v-dialog>

      <!-- Ends -->

      <UserAccountFormDialog
        @updateTableRow="updateTableRow"
      ></UserAccountFormDialog>

  </v-container>
</template>

<script>
import moment from 'moment';
import { EventBus } from '@/event_bus';
import { extend, setInteractionMode, } from "vee-validate";
import { required, max, min, confirmed, digits } from "vee-validate/dist/rules";
import UserAccountFormDialog from '../form-dialogs/UserAccountFormDialog.vue';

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
  name: "AdminAccounts",

  data: () => ({
    search: "",
    headers: [
      { text: "USER INFO", value: "user_info" },
      { text: "REGION", value: "region" },
      { text: "INSTITUTION", value: "institution_name" },
      { text: "DOMAINS", value: "assigned_domains", sortable: false,},
      { text: "ROLES", value: "roles", sortable: false,},
      { text: "STATUS", value: "status" },
      { text: "DATE CREATED", value: "created_at" },
      { text: "ACTION", value: "action", class: 'text-center' },
      
    ],
    is_loading: false,
    date_menu: false,
    show1: false,
    show2: false,
    show3: false,
    dialog_confirmation: false,
    dialog_domains: false,

    users: [],
    loading: false,
    is_processing: false,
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

    selected_user: null,
    selected_user_index: null,    
    selected: [],

    form: {
      user_id: null,
      domains: [],
    },

    selected_domain: null,
  }),
  components: {
    UserAccountFormDialog
  },

  methods: {
    today(date){
      return moment(date).format("MM-DD-YYYY") === moment().format("MM-DD-YYYY");
    },

    initialize(){
      // this.getAllUserRoles();
      this.loading = true;
      this.$store.dispatch('getUserAccounts')
      .then((response) => {
        this.loading = false;
        this.users = response.data.data;
      })
      .catch((error) => {
        this.loading = false;
        EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while fetching table's data! Please reload the page, check your internet connection or contact the system administrator for support`});
      })
    },

    getAllUserRoles(){
      this.roles = [];
      this.$store.dispatch('getUserRoles')
      .then((response) => {
        this.roles = response.data.roles;
      })
      .catch((error) => {
        EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while fetching user roles data! Please reload the page, check your internet connection or contact the system administrator for support`});
      })
    },

    showDeactivateConfirmation(val){
      this.setSelectedUser(val);
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'account_deactivation';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>deactivate</strong> the account of <strong class='primary--text'>${this.selected_user.user_info}</strong> ?`;
    },

    showEditForm(val){
      this.setSelectedUser(val);
      EventBus.$emit('editUser', val);
    },


    showActivateConfirmation(val){
      this.setSelectedUser(val);
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'primary';
      this.confirmation_dialog.action = 'account_activation';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='green--text'>activate</strong> the account of <strong class='primary--text'>${this.selected_user.user_info}</strong> ?`;
    },

    showApproveConfirmation(val){
      this.setSelectedUser(val);
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'primary';
      this.confirmation_dialog.action = 'approve_account';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='green--text'>approve</strong> the account of <strong class='primary--text'>${this.selected_user.user_info}</strong> ?`;
    },

    showDisapproveConfirmation(val){
      this.setSelectedUser(val);
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'disapprove_account';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>disapprove</strong> the account of <strong class='primary--text'>${this.selected_user.user_info}</strong> ?`;
    },

    showAssignConfirmation(){
      this.$refs.formObserver.validate().then((res) => {
        if(res){
          this.confirmation_dialog.show = true;
          this.confirmation_dialog.color = 'primary';
          this.confirmation_dialog.action = 'domain_assignment';
          this.confirmation_dialog.message = `Are you sure you want to <strong class='green--text'>assign</strong> the selected ${ this.form.domains.length > 1 ? this.form.domains.length : '' }
          ${ this.form.domains.length > 1 ? 'domains' : 'domain' } to <strong class='primary--text'>${this.selected_user.profile.full_name}</strong> ?`;
        }
      })

    },

    showRemoveDomainConfirmation(domain, user){
      this.setSelectedUser(user);
      this.selected_domain = domain;
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'red';
      this.confirmation_dialog.action = 'detach_domain_assigned';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> the <strong>${ this.selected_domain.name ? this.selected_domain.name : '' }</strong> domain
      from <strong class='primary--text'>${this.selected_user.profile.full_name}</strong> ?`;
    },

    showAddDomainFormDialog(item){
      this.setSelectedUser(item);
      this.dialog_domains = true;
      this.form.domains = [];
      try {
        this.$refs.formObserver.reset();
      } catch (error) {
        console.log();
      }
    },

    submitForm(){
      if(this.confirmation_dialog.action == 'account_deactivation'){
          this.is_processing = true; 
          this.$store.dispatch('deactivateUserAccount', { id: this.selected_user.id })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Account of ${this.selected_user.user_info} has been deactivated successfully.`});
            this.updateTableRowData(response.data.user);
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'account_activation'){
          this.is_processing = true; 
          this.$store.dispatch('activateUserAccount', { id: this.selected_user.id })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Account of ${this.selected_user.user_info} has been activated successfully.`});
            this.updateTableRowData(response.data.user);
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while activating the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while activating the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'approve_account'){
          this.is_processing = true; 
          this.$store.dispatch('approveUserAccount', { id: this.selected_user.id })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Account of ${this.selected_user.user_info} has been approved successfully.`});
            this.updateTableRowData(response.data.user);
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while approving the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while approving the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'disapprove_account'){
          this.is_processing = true; 
          this.$store.dispatch('disapproveUserAccount', { id: this.selected_user.id })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Account of ${this.selected_user.user_info} has been disapproved successfully.`});
            this.updateTableRowData(response.data.user);
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while disapproving the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while disapproving the account of ${this.selected_user.user_info}! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'bulk_approve_accounts'){
          this.is_processing = true; 
          this.$store.dispatch('bulkApproveUserAccount', { selected: this.selected.map((val) => { return val.id }) })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Selected account(s) has been approved successfully.`});
            this.initialize();
            this.selected = [];
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while approving the selected accounts! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while approving the selected accounts! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'bulk_disapprove_accounts'){
          this.is_processing = true; 
          this.$store.dispatch('bulkDisapproveUserAccount', { selected: this.selected.map((val) => { return val.id }) })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Selected account(s) has been disapproved successfully.`});
            this.initialize();
            this.selected = [];
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the selected accounts! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the selected accounts! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'bulk_deactivate_accounts'){
          this.is_processing = true; 
          this.$store.dispatch('bulkDeactivateUserAccount', { selected: this.selected.map((val) => { return val.id }) })
          .then((response) => {
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Selected account(s) has been deactivated successfully.`});
            this.initialize();
            this.selected = [];
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the selected accounts! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while deactivating the selected accounts! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'domain_assignment'){
          this.form.user_id = this.selected_user.id;
          this.is_processing = true; 
          this.$store.dispatch('assignDomain', this.form)
          .then((response) => {
            this.$refs.formObserver.reset();
            this.is_processing = false;        
            this.resetConfirmationDialog();
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Assigned successfully.`});
            this.dialog_domains = false;
            this.form.domains = [];
            this.updateTableRowData(response.data.user);
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while processing your request! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while processing your request! Please try again later or contact the system administrator for support`});
            }
          })
      }
      else if(this.confirmation_dialog.action == 'detach_domain_assigned'){
          this.form.user_id = this.selected_user.id;
          this.is_processing = true; 
          this.$store.dispatch('detachAssignedDomain', this.selected_domain)
          .then((response) => {
            this.is_processing = false;        
            this.selected_domain = null;
            this.resetConfirmationDialog();
            this.updateTableRowData(response.data.user);
            EventBus.$emit('showAlert', { status: true, type: 'success', message: `Removed successfully.`});
          })
          .catch((error) => {
            this.is_processing = false;        
            if(error.response.status && error.response.status == 401){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Unauthorized`});
            }
            else if(!(error.response.status) || (error.response.status && error.response.status != 401)){
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while processing your request! Please try again later or contact the system administrator for support`});
            }
            else{
              EventBus.$emit('showAlert', { status: true, type: 'error', message: `Something went wrong while processing your request! Please try again later or contact the system administrator for support`});
            }
          })
      }
    },

    bulkApprove(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'primary';
      this.confirmation_dialog.action = 'bulk_approve_accounts';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='primary--text'>approve</strong> the selected <br><strong class='primary--text'>${this.selected.length}</strong> ${this.selected.length > 1 ? 'accounts' : 'account'}?`;
    },

    bulkDisapprove(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'primary';
      this.confirmation_dialog.action = 'bulk_disapprove_accounts';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='primary--text'>disapprove</strong> the selected <br><strong class='primary--text'>${this.selected.length}</strong> ${this.selected.length > 1 ? 'accounts' : 'account'}?`;
    },


    bulkDeactivate(){
      this.confirmation_dialog.show = true;
      this.confirmation_dialog.color = 'primary';
      this.confirmation_dialog.action = 'bulk_deactivate_accounts';
      this.confirmation_dialog.message = `Are you sure you want to <strong class='primary--text'>deactivate</strong> the selected <br><strong class='primary--text'>${this.selected.length}</strong> ${this.selected.length > 1 ? 'accounts' : 'account'}?`;
    },


    /** Setters */
    setSelectedUser(val){
      this.selected_user = val;
      this.selected_user_index = this.users.indexOf(val);
    },

    resetConfirmationDialog(){
      this.confirmation_dialog.icon = 'mdi-alert-circle';
      this.confirmation_dialog.show = false;
      this.confirmation_dialog.message = '';
      this.confirmation_dialog.title = 'Confirmation';
      this.confirmation_dialog.action = null;
      this.confirmation_dialog.color = 'primary';
    },

    resetAccountForm(){
      this.profile_form = Object.assign({}, this.default_form);
      this.password = '';
      this.password_confirmation = '';
      this.$refs.user_account_observer.reset();
    },

    updateTableRowData(val){
      this.users.splice(this.selected_user_index, 1, val);
    },

    updateTableRow(val){
      this.users.splice(this.selected_user_index, 1, val);
    },

    setFormFillers(){
      if(this.formFillers){
        this.provinces = this.formFillers.provinces;
        this.cities = this.formFillers.cities;
      }
    },

    setAccountForm(){
      this.profile_form = Object.assign({}, this.selected_user.profile);
      this.profile_form.designation = this.selected_user.profile.position;
      this.profile_form.division = this.selected_user.profile.division;
      this.profile_form.email = this.selected_user.email;
      this.profile_form.roles = this.selected_user.user_roles;
      this.profile_form.hei = this.selected_user.institutions[0].id;
    },

    setRenderedComponent(){
      setTimeout(() => {
        this.$store.commit('setRenderedComponent', 'user-accounts-component');
        // if(this.user_roles.includes('Administrator')){
        //   this.$store.commit('setRenderedComponent', 'user-accounts-component');
        // }
      }, 2000);
    },

    setTableColumn(){
      if(this.user_roles.includes('Administrator', 'Super Admin')){
        this.headers.push({ text: "ACTION", value: "actions", sortable: false });
      }
    },

    activateEventListener(){
      EventBus.$on('addUserAccount', () => {
        this.account_dialog = true;
        this.is_editing = false;
        this.profile_form = Object.assign({}, this.default_form);
      });
    },

    save (date) {
      this.$refs.menu.save(date)
    },
    /** Setters Ends */
  },

  computed: {
    formFillers(){
      return [];
      // return this.$store.getters.getFormFillers;
    },

    AUTH_USER(){
      return this.$store.getters.GET_USER;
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

    GET_FORM_DATA() {
      return this.$store.getters.GET_FORM_DATA;
    },
    
    DOMAINS(){
      if(this.GET_FORM_DATA && this.GET_FORM_DATA.domains){
        let domains = [];
        if(this.selected_user && this.selected_user.domains.length > 1){
          try {
            domains = this.GET_FORM_DATA.domains.map((val) => val.name).filter((val) => !this.selected_user.domains.map((val_2) => val_2.name).includes(val));
          } catch (error) {
            console.log(error);
          }
        }
        else{
          domains = this.GET_FORM_DATA.domains.map((val) => val.name)
        }

        return domains;
      }
      return [];
    },
  },

  watch: {
    date_menu (val) {
      val && setTimeout(() => (this.$refs.picker.activePicker = 'YEAR'))
    },
    profile_form: {
      handler (val) {
        if(JSON.stringify(val) != JSON.stringify(this.default_info)){
          this.has_changes = true;
        }
        else{
          this.has_changes = false;
        }
      },
      deep: true
    }
  },

  created(){
    document.title = 'DX Survey - User Accounts';
    // this.setTableColumn();
    this.activateEventListener();
    this.setRenderedComponent();
    this.initialize();
  },


  beforeDestroy(){
    this.$store.commit('setRenderedComponent', null);
  }
};
</script>

<style scoped>
  th{
    border: 1px solid gray !important;
  }
  .v-data-table.v-data-table.v-data-table >>> td:last-child {
    position: sticky;
    right: 0 !important;
    background-color: white !important;
  }

  .v-data-table.v-data-table.v-data-table >>> th:last-child {
    position: sticky;
    right: 0 !important;
    background-color: white !important;
  }
</style>