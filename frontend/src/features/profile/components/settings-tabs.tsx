'use client';

import { useState } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { TabPanel, Tabs } from '@/components/ui/tabs';
import { useMe } from '../hooks';
import { ContactForm } from './contact-form';
import { ProfileForm } from './profile-form';
import { SkillsForm } from './skills-form';

export type SettingsTab = 'profile' | 'skills' | 'contact';

const TAB_ITEMS = [
  { value: 'profile', label: 'Profile' },
  { value: 'skills', label: 'Skills' },
  { value: 'contact', label: 'Contact' },
];

export function SettingsTabs({ initialTab }: { initialTab: SettingsTab }) {
  const [tab, setTab] = useState<SettingsTab>(initialTab);
  const { data, isPending, isError, refetch, isRefetching } = useMe();

  function onTabChange(value: string) {
    setTab(value as SettingsTab);
    // keep the address in step with the tab, so it can be shared or reloaded
    window.history.replaceState(null, '', `?tab=${value}`);
  }

  if (isPending) return <Skeleton className="h-96 max-w-2xl rounded-xl" />;

  if (isError) {
    return (
      <EmptyState
        icon={TriangleAlert}
        title="We could not load your settings"
        description="Check your connection and try again."
        action={
          <Button onClick={() => refetch()} loading={isRefetching}>
            Try again
          </Button>
        }
      />
    );
  }

  return (
    <Tabs items={TAB_ITEMS} value={tab} onValueChange={onTabChange} className="max-w-2xl">
      <TabPanel value="profile">
        <ProfileForm profile={data.profile} />
      </TabPanel>
      <TabPanel value="skills">
        <SkillsForm skills={data.skills} />
      </TabPanel>
      <TabPanel value="contact">
        <ContactForm contact={data.contact} />
      </TabPanel>
    </Tabs>
  );
}
