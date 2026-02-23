"use client";
import { useState } from 'react';
import { useAdmin } from '@/contexts/AdminContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { 
  Save,
  Globe,
  Mail,
  Shield,
  Bell,
  Palette
} from 'lucide-react';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    siteName: 'AutoVault',
    siteDescription: 'Premium Car Marketplace',
    contactEmail: 'support@autovault.com',
    supportPhone: '+1 (555) 123-4567',
    maintenanceMode: false,
    allowRegistration: true,
    requireEmailVerification: true,
    autoApproveVehicles: false,
    maxImagesPerVehicle: 10,
    defaultCurrency: 'USD',
    notifyAdminOnNewVehicle: true,
    notifyAdminOnNewUser: true,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully');
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Configure platform settings and preferences.
          </p>
        </div>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="dashboard-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10">
              <Globe className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-display font-bold">General</h2>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="siteDescription">Site Description</Label>
              <Textarea
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
                rows={2}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="defaultCurrency">Default Currency</Label>
              <Input
                id="defaultCurrency"
                value={settings.defaultCurrency}
                onChange={(e) => setSettings({ ...settings, defaultCurrency: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxImages">Max Images per Vehicle</Label>
              <Input
                id="maxImages"
                type="number"
                min="1"
                max="20"
                value={settings.maxImagesPerVehicle}
                onChange={(e) => setSettings({ ...settings, maxImagesPerVehicle: Number(e.target.value) })}
              />
            </div>
          </div>
        </div>

        {/* Contact Settings */}
        <div className="dashboard-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-green-100">
              <Mail className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-xl font-display font-bold">Contact</h2>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="contactEmail">Support Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supportPhone">Support Phone</Label>
              <Input
                id="supportPhone"
                value={settings.supportPhone}
                onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="dashboard-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-red-100">
              <Shield className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="text-xl font-display font-bold">Security & Access</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>Maintenance Mode</Label>
                <p className="text-xs text-muted-foreground">Temporarily disable the site for users</p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Allow Registration</Label>
                <p className="text-xs text-muted-foreground">Allow new users to register</p>
              </div>
              <Switch
                checked={settings.allowRegistration}
                onCheckedChange={(checked) => setSettings({ ...settings, allowRegistration: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Require Email Verification</Label>
                <p className="text-xs text-muted-foreground">Users must verify email before accessing</p>
              </div>
              <Switch
                checked={settings.requireEmailVerification}
                onCheckedChange={(checked) => setSettings({ ...settings, requireEmailVerification: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>Auto-approve Vehicles</Label>
                <p className="text-xs text-muted-foreground">Skip manual review for new listings</p>
              </div>
              <Switch
                checked={settings.autoApproveVehicles}
                onCheckedChange={(checked) => setSettings({ ...settings, autoApproveVehicles: checked })}
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="dashboard-card">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-blue-100">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-display font-bold">Notifications</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <Label>New Vehicle Notifications</Label>
                <p className="text-xs text-muted-foreground">Get notified when new vehicles are listed</p>
              </div>
              <Switch
                checked={settings.notifyAdminOnNewVehicle}
                onCheckedChange={(checked) => setSettings({ ...settings, notifyAdminOnNewVehicle: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <Label>New User Notifications</Label>
                <p className="text-xs text-muted-foreground">Get notified when new users register</p>
              </div>
              <Switch
                checked={settings.notifyAdminOnNewUser}
                onCheckedChange={(checked) => setSettings({ ...settings, notifyAdminOnNewUser: checked })}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
