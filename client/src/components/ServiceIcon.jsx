import React from 'react';
import {
  Globe, Code2, Smartphone, Cpu, TabletSmartphone, Cloud,
  BrainCircuit, Palette, ShoppingCart, Database, Landmark,
  HeartPulse, ShoppingBag, Truck, Factory, Layers,
} from 'lucide-react';

const ICONS = {
  Globe,
  Code2,
  Smartphone,
  Cpu,
  TabletSmartphone,
  Cloud,
  BrainCircuit,
  Palette,
  ShoppingCart,
  Database,
  Landmark,
  HeartPulse,
  ShoppingBag,
  Truck,
  Factory,
  Layers,
};

export default function ServiceIcon({ name, size = 22 }) {
  const Icon = ICONS[name] || Globe;
  return <Icon size={size} />;
}
