import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Switch from '../../components/ui/Switch';

export const AppSettings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const { register, handleSubmit } = useForm({
    defaultValues: {
      appName: 'Verdan Services',
      supportEmail: 'support@verdan.com',
      companyName: 'Verdan Technologies Private Limited',
      companyAddress: '102, Pride Silicon Valley, Sector 6, HSR Layout, Bengaluru',
      commissionRate: '15%',
      minPayout: '₹20.00',
      taxRate: '18%',
      gstin: '29ABCDE1234F1ZH',
      smsProvider: 'Twilio',
      smsSender: 'VERDAN',
      smtpHost: 'smtp.mailgun.org',
      smtpUser: 'postmaster@verdan.com',
      androidBuild: '1.4.2',
      iosBuild: '1.4.0',
      enableMaintenance: false,
    }
  });

  const onSubmit = () => {
    toast.success('Configuration parameters updated successfully!');
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'company', label: 'Company Info' },
    { id: 'commission', label: 'Commission' },
    { id: 'gst', label: 'GST Settings' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'sms', label: 'SMS Gateway' },
    { id: 'email', label: 'Email SMTP' },
    { id: 'security', label: 'Security' },
    { id: 'version', label: 'App Version' },
  ];

  return (
    <div className="flex flex-col gap-6 text-left">
      <div>
        <h2 className="text-xl font-bold font-display text-text-main">System Configurations</h2>
        <p className="text-xs text-muted-main">Configure global variables, tax brackets, credentials and deployment switches.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Tabs sidebar menu */}
        <div className="w-full lg:w-56 shrink-0 flex flex-col gap-1 border border-border-main p-2 bg-bg-card rounded-xl shadow-premium h-fit select-none">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full py-2.5 px-4 text-left text-xs font-bold rounded-lg border transition-all cursor-pointer
                ${activeTab === tab.id 
                  ? 'border-primary-main bg-primary-main/10 text-primary-main' 
                  : 'border-transparent hover:bg-bg-accent/40 text-muted-main'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content forms */}
        <div className="flex-1 p-6 border border-border-main rounded-xl bg-bg-card shadow-premium">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 max-w-lg">
            {activeTab === 'general' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">General Settings</h3>
                <Input label="App Name" {...register('appName')} />
                <Input label="Support Email" {...register('supportEmail')} />
              </>
            )}

            {activeTab === 'company' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">Company Information</h3>
                <Input label="Registered Entity Name" {...register('companyName')} />
                <Input label="Business Address" {...register('companyAddress')} />
              </>
            )}

            {activeTab === 'commission' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">Commission Rates</h3>
                <Input label="Platform Commission Share (%)" {...register('commissionRate')} />
                <Input label="Minimum Settlement Payout" {...register('minPayout')} />
              </>
            )}

            {activeTab === 'gst' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">GST Settings</h3>
                <Input label="Standard Tax Bracket Rate (%)" {...register('taxRate')} />
                <Input label="Corporate Tax Code (GSTIN/TIN)" {...register('gstin')} />
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">Alert Configs</h3>
                <Switch label="Notify clients on workers booking acceptances" checked={true} />
                <Switch label="Notify workers on payouts transfers completions" checked={true} />
              </>
            )}

            {activeTab === 'sms' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">SMS Gateway credentials</h3>
                <Input label="SMS Gateway Provider Name" {...register('smsProvider')} />
                <Input label="Sender Header ID" {...register('smsSender')} />
              </>
            )}

            {activeTab === 'email' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">Email SMTP settings</h3>
                <Input label="SMTP Host Server" {...register('smtpHost')} />
                <Input label="SMTP Auth ID" {...register('smtpUser')} />
              </>
            )}

            {activeTab === 'security' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">Security Parameters</h3>
                <Switch label="Mandatory Multi-factor Auth (MFA) for Admin roles" checked={false} />
                <Switch label="Block system access requests from foreign IP addresses" checked={true} />
              </>
            )}

            {activeTab === 'version' && (
              <>
                <h3 className="font-display font-semibold text-sm text-text-main uppercase tracking-wider border-b border-border-main pb-2">App Deployment Release</h3>
                <Input label="Mandatory Android Build Release" {...register('androidBuild')} />
                <Input label="Mandatory iOS Build Release" {...register('iosBuild')} />
              </>
            )}

            <Button variant="primary" type="submit" className="w-full sm:w-fit mt-4 cursor-pointer">
              Save Configuration
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AppSettings;
