import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Package, Heart, Star, Settings, LogOut, ChevronRight, Award, MapPin, Truck, Check, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { format } from 'date-fns';

const statusConfig = {
  processing: { icon: Clock, label: 'Processing', color: 'bg-accent/10 text-accent' },
  shipped: { icon: Truck, label: 'Shipped', color: 'bg-blue-500/10 text-blue-600' },
  delivered: { icon: Check, label: 'Delivered', color: 'bg-green-500/10 text-green-600' },
  cancelled: { icon: Package, label: 'Cancelled', color: 'bg-destructive/10 text-destructive' },
};

export default function Account() {
  const [activeTab, setActiveTab] = useState('orders');

  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: () => base44.auth.me(),
  });

  const { data: orders = [] } = useQuery({
    queryKey: ['orders'],
    queryFn: () => base44.entities.Order.list('-created_date', 50),
  });

  const { data: wishlist = [] } = useQuery({
    queryKey: ['wishlist'],
    queryFn: () => base44.entities.Wishlist.list(),
  });

  const totalPoints = orders.reduce((sum, o) => sum + (o.loyalty_points_earned || 0), 0);
  const tierThresholds = [
    { name: 'Bronze', min: 0 },
    { name: 'Silver', min: 500 },
    { name: 'Gold', min: 1500 },
    { name: 'Platinum', min: 5000 },
  ];
  const currentTier = [...tierThresholds].reverse().find(t => totalPoints >= t.min) || tierThresholds[0];
  const nextTier = tierThresholds[tierThresholds.indexOf(currentTier) + 1];
  const progressToNext = nextTier ? Math.min(100, ((totalPoints - currentTier.min) / (nextTier.min - currentTier.min)) * 100) : 100;

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl lg:text-3xl font-light">My Account</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back, {user?.full_name || 'there'}
          </p>
        </div>
        <Button
          variant="outline"
          className="rounded-full text-xs tracking-wider uppercase gap-2 w-fit"
          onClick={() => base44.auth.logout()}
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </Button>
      </div>

      {/* Loyalty Card */}
      <div className="rounded-2xl bg-gradient-to-br from-foreground to-foreground/80 text-background p-6 lg:p-8 mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Award className="h-4 w-4 opacity-60" />
              <span className="text-xs tracking-[0.2em] uppercase opacity-60">{currentTier.name} Member</span>
            </div>
            <p className="text-3xl font-light">{totalPoints.toLocaleString()} <span className="text-lg opacity-60">pts</span></p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-60">{user?.email}</p>
          </div>
        </div>
        {nextTier && (
          <div>
            <div className="flex justify-between text-xs mb-2 opacity-60">
              <span>{currentTier.name}</span>
              <span>{nextTier.name}</span>
            </div>
            <Progress value={progressToNext} className="h-1 bg-background/20" />
            <p className="text-xs opacity-60 mt-2">
              {(nextTier.min - totalPoints).toLocaleString()} points to {nextTier.name}
            </p>
          </div>
        )}
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="bg-transparent border-b border-border rounded-none w-full justify-start gap-0 h-auto p-0">
          {[
            { value: 'orders', label: 'Orders', icon: Package },
            { value: 'wishlist', label: 'Wishlist', icon: Heart },
            { value: 'settings', label: 'Settings', icon: Settings },
          ].map(tab => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none text-xs tracking-wider uppercase px-6 py-3 gap-2"
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Orders */}
        <TabsContent value="orders" className="mt-6">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No orders yet</p>
              <Button asChild variant="outline" className="mt-4 rounded-full">
                <Link to="/shop">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map(order => {
                const status = statusConfig[order.status] || statusConfig.processing;
                const StatusIcon = status.icon;
                return (
                  <div key={order.id} className="rounded-xl border border-border p-4 lg:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div>
                        <p className="text-sm font-medium">{order.order_number}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.created_date ? format(new Date(order.created_date), 'MMM d, yyyy') : ''}
                        </p>
                      </div>
                      <Badge variant="secondary" className={`${status.color} gap-1 text-xs`}>
                        <StatusIcon className="h-3 w-3" />
                        {status.label}
                      </Badge>
                    </div>

                    {/* Order items */}
                    <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
                      {order.items?.map((item, i) => (
                        <div key={i} className="h-16 w-14 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                          {item.product_image && (
                            <img src={item.product_image} alt={item.product_name} className="h-full w-full object-cover" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <p className="text-sm">
                        {order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''} · <span className="font-medium">${order.total?.toFixed(2)}</span>
                      </p>
                      {order.tracking_number && (
                        <p className="text-xs text-muted-foreground">
                          Tracking: {order.tracking_number}
                        </p>
                      )}
                    </div>

                    {/* Progress tracker */}
                    {order.status !== 'cancelled' && (
                      <div className="flex items-center gap-1 mt-4 pt-4 border-t border-border">
                        {['processing', 'shipped', 'delivered'].map((s, i) => {
                          const steps = ['processing', 'shipped', 'delivered'];
                          const currentIdx = steps.indexOf(order.status);
                          const isCompleted = i <= currentIdx;
                          const isCurrent = i === currentIdx;
                          return (
                            <React.Fragment key={s}>
                              <div className={`h-2 w-2 rounded-full ${isCompleted ? 'bg-foreground' : 'bg-border'}`} />
                              {i < steps.length - 1 && (
                                <div className={`flex-1 h-px ${i < currentIdx ? 'bg-foreground' : 'bg-border'}`} />
                              )}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* Wishlist */}
        <TabsContent value="wishlist" className="mt-6">
          {wishlist.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">Your wishlist is empty</p>
              <Button asChild variant="outline" className="mt-4 rounded-full">
                <Link to="/shop">Explore Products</Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {wishlist.map(item => (
                <Link key={item.id} to={`/product/${item.product_id}`} className="group">
                  <div className="aspect-[3/4] rounded-xl bg-muted overflow-hidden mb-2">
                    {item.product_image && (
                      <img src={item.product_image} alt={item.product_name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    )}
                  </div>
                  <p className="text-sm font-medium">{item.product_name}</p>
                  <p className="text-sm text-muted-foreground">${item.price?.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Settings */}
        <TabsContent value="settings" className="mt-6">
          <div className="max-w-lg space-y-4">
            <div className="rounded-xl border border-border p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Profile Information</p>
                <p className="text-xs text-muted-foreground mt-0.5">{user?.full_name} · {user?.email}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="rounded-xl border border-border p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Saved Addresses</p>
                <p className="text-xs text-muted-foreground mt-0.5">Manage your shipping addresses</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="rounded-xl border border-border p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Notifications</p>
                <p className="text-xs text-muted-foreground mt-0.5">Order updates and promotions</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}