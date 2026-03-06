import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Modal, Pressable, Alert, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/contexts/AuthContext';
import { useFeedback, type FeedbackType, type ServiceCategory } from '@/contexts/FeedbackContext';
import * as ImagePicker from 'expo-image-picker';

// Icons
const BackIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M19 12H5M12 19l-7-7 7-7" stroke="#374151" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TrashIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="#DC2626" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CloseIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M18 6L6 18M6 6l12 12" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const ChevronDownIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M6 9l6 6 6-6" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CommentIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CategoryIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PlusIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 5v14M5 12h14" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const LocationPinIcon = ({ color = '#22C55E' }: { color?: string }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" fill={color} />
    <Circle cx={12} cy={10} r={3} fill="#FFFFFF" />
  </Svg>
);

const UploadIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const DraftsIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const GalleryIcon = () => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={18} height={18} rx={2} stroke="#FFFFFF" strokeWidth={1.5} />
    <Circle cx={8.5} cy={8.5} r={1.5} fill="#FFFFFF" />
    <Path d="M21 15l-5-5L5 21" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CameraIcon = () => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={12} cy={13} r={4} stroke="#FFFFFF" strokeWidth={1.5} />
  </Svg>
);

const FolderIcon = () => (
  <Svg width={32} height={32} viewBox="0 0 24 24" fill="none">
    <Path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2v11z" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HealthIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const InfrastructureIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Rect x={3} y={3} width={7} height={9} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Rect x={14} y={3} width={7} height={5} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Rect x={14} y={12} width={7} height={9} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Rect x={3} y={16} width={7} height={5} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const SocialWelfareIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={9} cy={7} r={4} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EnvironmentIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PeaceOrderIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PublicFacilitiesIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EconomicServicesIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Circle cx={12} cy={12} r={10} stroke={color} strokeWidth={2} />
    <Path d="M12 6v12M9 9c0-1 1-2 3-2s3 1 3 2-1 2-3 2-3 1-3 2 1 2 3 2 3-1 3-2" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const AgricultureIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const EducationIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M4 19.5A2.5 2.5 0 016.5 17H20" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const HousingIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M9 22V12h6v10" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const TourismIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Circle cx={12} cy={10} r={3} stroke={color} strokeWidth={2} />
  </Svg>
);

const TransportationIcon = ({ color = '#374151' }: { color?: string }) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Rect x={1} y={3} width={15} height={13} rx={2} stroke={color} strokeWidth={2} />
    <Path d="M16 8h4l3 3v5h-7V8zM5.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM18.5 18.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const CheckIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const LightbulbIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M9 18h6M10 22h4M12 2v1M4.22 4.22l.71.71M1 12h1M4.22 19.78l.71-.71M12 17a5 5 0 100-10 5 5 0 000 10z" stroke="#EAB308" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// Types - using local types that match UI, will map to context types on submit
type LocalFeedbackType = 'COMPLAINT' | 'SUGGESTION' | 'COMPLIMENT';
type LocalServiceCategory = 'Health' | 'Infrastructure' | 'Social Welfare' | 'Environment' | 'Peace and Order' | 'Public Facilities' | 'Economic Services' | 'Agriculture' | 'Education' | 'Housing' | 'Tourism' | 'Transportation' | null;

interface Location {
  id: string;
  name: string;
}

// Data
const locations: Location[] = [
  { id: '1', name: 'My location (Anonas)' },
  { id: '2', name: 'City Hall' },
  { id: '3', name: 'Anonas' },
  { id: '4', name: 'Bactad East' },
  { id: '5', name: 'Bayaoas' },
  { id: '6', name: 'Bolaoen' },
  { id: '7', name: 'Cabaruan' },
  { id: '8', name: 'Cabuloan' },
  { id: '9', name: 'Camanang' },
  { id: '10', name: 'Camantiles' },
  { id: '11', name: 'Casantaan' },
  { id: '12', name: 'Catablan' },
  { id: '13', name: 'Cayambanan' },
  { id: '14', name: 'Consolacion' },
  { id: '15', name: 'Dilan Paurido' },
  { id: '16', name: 'Labit Proper' },
  { id: '17', name: 'Labit West' },
  { id: '18', name: 'Mabanogbog' },
  { id: '19', name: 'Macalong' },
  { id: '20', name: 'Nancalobasaan' },
  { id: '21', name: 'Oltama' },
  { id: '22', name: 'Palina East' },
  { id: '23', name: 'Palina West' },
  { id: '24', name: 'Pinmaludpod' },
  { id: '25', name: 'Poblacion' },
  { id: '26', name: 'Pedro T. Orata' },
  { id: '27', name: 'San Jose' },
  { id: '28', name: 'San Vicente' },
  { id: '29', name: 'Santa Lucia' },
  { id: '30', name: 'Santo Domingo' },
  { id: '31', name: 'Sugcong' },
  { id: '32', name: 'Tipuso' },
  { id: '33', name: 'Tulong' },
];

const serviceCategories = [
  { id: 'Health', label: 'Health', description: 'hospitals, clinics, medical supplies, disease control', icon: HealthIcon },
  { id: 'Infrastructure', label: 'Infrastructure', description: 'roads, bridges, drainage, buildings, water supply', icon: InfrastructureIcon },
  { id: 'Social Welfare', label: 'Social Welfare', description: 'assistance programs, child care, elderly support', icon: SocialWelfareIcon },
  { id: 'Environment', label: 'Environment', description: 'garbage collection, sanitation, pollution control', icon: EnvironmentIcon },
  { id: 'Peace and Order', label: 'Peace and Order', description: 'police, fire protection, jail facilities', icon: PeaceOrderIcon },
  { id: 'Public Facilities', label: 'Public Facilities', description: 'markets, parks, cemetery, sports centers', icon: PublicFacilitiesIcon },
  { id: 'Economic Services', label: 'Economic Services', description: 'business permits, job placement, investments', icon: EconomicServicesIcon },
  { id: 'Agriculture', label: 'Agriculture', description: 'farming support, livestock, fisheries, pest control', icon: AgricultureIcon },
  { id: 'Education', label: 'Education', description: 'school buildings, facilities, equipment', icon: EducationIcon },
  { id: 'Housing', label: 'Housing', description: 'low-cost housing, mass dwellings', icon: HousingIcon },
  { id: 'Tourism', label: 'Tourism', description: 'attractions, facilities, promotions', icon: TourismIcon },
  { id: 'Transportation', label: 'Transportation', description: 'connectivity, transport facilities', icon: TransportationIcon },
];

// Modals
function FeedbackTypeModal({ 
  visible, 
  onClose, 
  selected, 
  onSelect 
}: { 
  visible: boolean; 
  onClose: () => void; 
  selected: LocalFeedbackType[]; 
  onSelect: (types: LocalFeedbackType[]) => void;
}) {
  const [tempSelected, setTempSelected] = useState<LocalFeedbackType[]>(selected);

  const toggleType = (type: LocalFeedbackType) => {
    if (tempSelected.includes(type)) {
      setTempSelected(tempSelected.filter(t => t !== type));
    } else {
      setTempSelected([...tempSelected, type]);
    }
  };

  const handleConfirm = () => {
    onSelect(tempSelected);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.bottomSheetOverlay}>
        <Pressable style={styles.bottomSheetBackdrop} onPress={onClose} />
        <View style={styles.bottomSheetContent}>
          <View style={styles.bottomSheetHandle} />
          
          <View style={styles.bottomSheetHeader}>
            <View style={styles.bottomSheetTitleRow}>
              <View style={styles.feedbackIconBg}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" fill="#1F2937" />
                </Svg>
              </View>
              <View>
                <Text style={styles.bottomSheetTitle}>Select feedback type</Text>
                <Text style={styles.bottomSheetSubtitle}>Select all that applies</Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.tipRow}>
            <LightbulbIcon />
            <Text style={styles.tipText}>Post displays the type with the highest importance</Text>
          </View>

          <View style={styles.feedbackOptions}>
            <TouchableOpacity style={styles.feedbackOption} onPress={() => toggleType('COMPLAINT')}>
              <View style={[styles.radioCircle, tempSelected.includes('COMPLAINT') && styles.radioSelected]}>
                {tempSelected.includes('COMPLAINT') && <View style={styles.radioInner} />}
              </View>
              <View style={[styles.feedbackBadge, { backgroundColor: '#EF4444' }]}>
                <Text style={styles.feedbackBadgeText}>COMPLAINT</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.feedbackOption} onPress={() => toggleType('SUGGESTION')}>
              <View style={[styles.radioCircle, tempSelected.includes('SUGGESTION') && styles.radioSelected]}>
                {tempSelected.includes('SUGGESTION') && <View style={styles.radioInner} />}
              </View>
              <View style={[styles.feedbackBadge, { backgroundColor: Colors.primary }]}>
                <Text style={styles.feedbackBadgeText}>SUGGESTION</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.feedbackOption} onPress={() => toggleType('COMPLIMENT')}>
              <View style={[styles.radioCircle, tempSelected.includes('COMPLIMENT') && styles.radioSelected]}>
                {tempSelected.includes('COMPLIMENT') && <View style={styles.radioInner} />}
              </View>
              <View style={[styles.feedbackBadge, { backgroundColor: '#22C55E' }]}>
                <Text style={styles.feedbackBadgeText}>COMPLIMENT</Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function ServiceCategoryModal({
  visible,
  onClose,
  selected,
  onSelect
}: {
  visible: boolean;
  onClose: () => void;
  selected: LocalServiceCategory;
  onSelect: (category: LocalServiceCategory) => void;
}) {
  const [tempSelected, setTempSelected] = useState<LocalServiceCategory>(selected);

  const handleConfirm = () => {
    onSelect(tempSelected);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.bottomSheetOverlay}>
        <Pressable style={styles.bottomSheetBackdrop} onPress={onClose} />
        <View style={styles.bottomSheetContentLarge}>
          <View style={styles.bottomSheetHandle} />
          
          <View style={styles.bottomSheetHeader}>
            <View style={styles.bottomSheetTitleRow}>
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path d="M12 2L2 7l10 5 10-5-10-5z" fill={Colors.primary} />
                <Path d="M2 17l10 5 10-5" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                <Path d="M2 12l10 5 10-5" stroke={Colors.primary} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={styles.bottomSheetTitle}>Select service category</Text>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <CloseIcon />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.categoryScrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.categoryOptions}>
              {serviceCategories.map((cat) => {
                const Icon = cat.icon;
                const isSelected = tempSelected === cat.id;
                const iconColor = isSelected ? Colors.primary : '#374151';
                return (
                  <TouchableOpacity 
                    key={cat.id} 
                    style={styles.categoryOption}
                    onPress={() => setTempSelected(cat.id as LocalServiceCategory)}
                  >
                    <View style={styles.categoryLeft}>
                      <View style={[styles.categoryPill, isSelected && styles.categoryPillSelected]}>
                        <Icon color={iconColor} />
                        <Text style={[styles.categoryPillText, isSelected && styles.categoryPillTextSelected]}>{cat.label}</Text>
                      </View>
                      {cat.description ? (
                        <Text style={styles.categoryDescription}>{cat.description}</Text>
                      ) : null}
                    </View>
                    {isSelected && (
                      <View style={styles.checkCircle}>
                        <CheckIcon />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function LocationModal({
  visible,
  onClose,
  selected,
  onSelect
}: {
  visible: boolean;
  onClose: () => void;
  selected: Location | null;
  onSelect: (location: Location | null) => void;
}) {
  const [tempSelected, setTempSelected] = useState<Location | null>(selected);
  const [searchQuery, setSearchQuery] = useState('');

  const handleConfirm = () => {
    onSelect(tempSelected);
    onClose();
  };

  const filteredLocations = locations.filter(loc => 
    loc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalContent} onPress={e => e.stopPropagation()}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleRow}>
              <LocationPinIcon color="#374151" />
              <Text style={styles.modalTitle}>Select location</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchInputContainer}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
              <Circle cx={11} cy={11} r={8} stroke="#9CA3AF" strokeWidth={2} />
              <Path d="M21 21l-4.35-4.35" stroke="#9CA3AF" strokeWidth={2} strokeLinecap="round" />
            </Svg>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              underlineColorAndroid="transparent"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          
          <View style={styles.modalDivider} />

          <ScrollView style={styles.locationScrollView} showsVerticalScrollIndicator={false}>
            <View style={styles.locationOptions}>
              {filteredLocations.map((loc) => (
                <TouchableOpacity 
                  key={loc.id} 
                  style={styles.locationOption}
                  onPress={() => setTempSelected(loc)}
                >
                  <View style={[styles.radioCircle, tempSelected?.id === loc.id && styles.radioSelected]}>
                    {tempSelected?.id === loc.id && <View style={styles.radioInner} />}
                  </View>
                  <Text style={styles.locationText}>{loc.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
            <Text style={styles.confirmButtonText}>Confirm</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function MediaPickerModal({
  visible,
  onClose,
  onSelect
}: {
  visible: boolean;
  onClose: () => void;
  onSelect: (source: 'gallery' | 'camera' | 'file') => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalContent} onPress={e => e.stopPropagation()}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select media</Text>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalDivider} />

          <View style={styles.mediaOptions}>
            <TouchableOpacity style={styles.mediaOption} onPress={() => { onSelect('gallery'); onClose(); }}>
              <View style={styles.mediaIconCircle}>
                <GalleryIcon />
              </View>
              <Text style={styles.mediaLabel}>Gallery</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.mediaOption} onPress={() => { onSelect('camera'); onClose(); }}>
              <View style={styles.mediaIconCircle}>
                <CameraIcon />
              </View>
              <Text style={styles.mediaLabel}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.mediaOption} onPress={() => { onSelect('file'); onClose(); }}>
              <View style={styles.mediaIconCircle}>
                <FolderIcon />
              </View>
              <Text style={styles.mediaLabel}>File Manager</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function DeleteConfirmModal({
  visible,
  onClose,
  onConfirm
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.modalContent} onPress={e => e.stopPropagation()}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleRow}>
              <TrashIcon />
              <Text style={styles.modalTitle}>Confirm delete</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalDivider} />

          <Text style={styles.deleteMessage}>
            This action cannot be undone. Are you sure you want to delete this draft?
          </Text>

          <View style={styles.deleteButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.deleteButton} onPress={onConfirm}>
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// Confirm Post Modal
function ConfirmPostModal({
  visible,
  onClose,
  onConfirm,
  isLoading
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose} />
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleRow}>
              <View style={[styles.modalIconBg, { backgroundColor: Colors.primary }]}>
                <UploadIcon />
              </View>
              <Text style={styles.modalTitle}>Post feedback</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalDivider} />

          <Text style={styles.confirmMessage}>
            Are you sure this feedback is accurate and truthful? By posting, you confirm that the information provided is real and will be visible to everyone in the community.
          </Text>

          <View style={styles.confirmButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose} disabled={isLoading}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.confirmPostButton, isLoading && { opacity: 0.6 }]} 
              onPress={onConfirm}
              disabled={isLoading}
            >
              <Text style={styles.confirmPostButtonText}>{isLoading ? 'Posting...' : 'Post'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Confirm Draft Modal
function ConfirmDraftModal({
  visible,
  onClose,
  onConfirm,
  isLoading
}: {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading: boolean;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <TouchableOpacity style={styles.modalBackdrop} activeOpacity={1} onPress={onClose} />
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <View style={styles.modalTitleRow}>
              <View style={[styles.modalIconBg, { backgroundColor: '#F59E0B' }]}>
                <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
                  <Path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </Svg>
              </View>
              <Text style={styles.modalTitle}>Save as Draft</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <CloseIcon />
            </TouchableOpacity>
          </View>
          
          <View style={styles.modalDivider} />

          <Text style={styles.confirmMessage}>
            Are you sure you want to save this feedback as a draft? You can continue editing and post it later.
          </Text>

          <View style={styles.confirmButtons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose} disabled={isLoading}>
              <Text style={styles.cancelButtonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.confirmDraftButton, isLoading && { opacity: 0.6 }]} 
              onPress={onConfirm}
              disabled={isLoading}
            >
              <Text style={styles.confirmDraftButtonText}>{isLoading ? 'Saving...' : 'Save Draft'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

// Success Modal
function SuccessModal({
  visible,
  onSeePost
}: {
  visible: boolean;
  onSeePost: () => void;
}) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.successModalContent}>
          {/* Success Icon */}
          <View style={styles.successIconContainer}>
            <View style={styles.successIconCircle}>
              <Svg width={48} height={48} viewBox="0 0 24 24" fill="none">
                <Path d="M20 6L9 17l-5-5" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </View>
          </View>

          <Text style={styles.successTitle}>Posted Successfully!</Text>
          <Text style={styles.successMessage}>
            Your feedback has been posted and is now visible to the community.
          </Text>

          <TouchableOpacity style={styles.seePostButton} onPress={onSeePost}>
            <Text style={styles.seePostButtonText}>See Post</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

// Default Avatar Component
function DefaultAvatar() {
  return (
    <Svg width={40} height={40} viewBox="0 0 40 40" fill="none">
      <Circle cx={20} cy={20} r={20} fill="#E5E7EB" />
      <Circle cx={20} cy={16} r={7} fill="#9CA3AF" />
      <Path d="M6 36c0-7.732 6.268-14 14-14s14 6.268 14 14" fill="#9CA3AF" />
    </Svg>
  );
}

export default function CreateScreen() {
  const { user } = useAuth();
  const { createFeedback, saveDraft, isLoading } = useFeedback();
  const [feedbackTypes, setFeedbackTypes] = useState<LocalFeedbackType[]>([]);
  const [serviceCategory, setServiceCategory] = useState<LocalServiceCategory>(null);
  const [location, setLocation] = useState<Location | null>(null);
  const [content, setContent] = useState('');
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  // Modal states
  const [feedbackTypeModalVisible, setFeedbackTypeModalVisible] = useState(false);
  const [serviceCategoryModalVisible, setServiceCategoryModalVisible] = useState(false);
  const [locationModalVisible, setLocationModalVisible] = useState(false);
  const [mediaPickerModalVisible, setMediaPickerModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [confirmPostModalVisible, setConfirmPostModalVisible] = useState(false);
  const [confirmDraftModalVisible, setConfirmDraftModalVisible] = useState(false);
  const [successModalVisible, setSuccessModalVisible] = useState(false);

  // Map local types to context types
  const mapFeedbackType = (type: LocalFeedbackType): FeedbackType => {
    const mapping: Record<LocalFeedbackType, FeedbackType> = {
      'COMPLAINT': 'Complaint',
      'SUGGESTION': 'Suggestion',
      'COMPLIMENT': 'Compliment',
    };
    return mapping[type];
  };

  const handlePost = () => {
    // Validation
    if (feedbackTypes.length === 0) {
      Alert.alert('Required', 'Please select at least one feedback type');
      return;
    }
    if (!serviceCategory) {
      Alert.alert('Required', 'Please select a service category');
      return;
    }
    if (!location) {
      Alert.alert('Required', 'Please select a location');
      return;
    }
    if (!content.trim()) {
      Alert.alert('Required', 'Please enter your feedback content');
      return;
    }

    // Show confirmation modal
    setConfirmPostModalVisible(true);
  };

  const confirmPost = async () => {
    try {
      await createFeedback({
        feedbackTypes: feedbackTypes.map(mapFeedbackType),
        subcategory: serviceCategory as ServiceCategory,
        location: location!.name,
        content: content.trim(),
        images: selectedImages,
      });

      // Close confirmation modal and show success modal
      setConfirmPostModalVisible(false);
      setSuccessModalVisible(true);
    } catch (error) {
      setConfirmPostModalVisible(false);
      Alert.alert('Error', 'Failed to post feedback. Please try again.');
    }
  };

  const handleSeePost = () => {
    setSuccessModalVisible(false);
    // Clear form
    setContent('');
    setFeedbackTypes([]);
    setServiceCategory(null);
    setLocation(null);
    setSelectedImages([]);
    // Navigate to home feed
    router.replace('/(tabs)');
  };

  const handleSaveDraft = () => {
    if (!content.trim() && feedbackTypes.length === 0) {
      Alert.alert('Empty Draft', 'Please add some content before saving as draft');
      return;
    }

    // Show confirmation modal
    setConfirmDraftModalVisible(true);
  };

  const confirmDraft = async () => {
    try {
      await saveDraft({
        feedbackTypes: feedbackTypes.map(mapFeedbackType),
        subcategory: (serviceCategory || 'Health') as ServiceCategory,
        location: location?.name || '',
        content: content.trim(),
        images: selectedImages,
      });

      setConfirmDraftModalVisible(false);
      // Reset form back to initial state
      setContent('');
      setFeedbackTypes([]);
      setServiceCategory(null);
      setLocation(null);
      setSelectedImages([]);
      Alert.alert('Saved', 'Your draft has been saved!');
    } catch (error) {
      setConfirmDraftModalVisible(false);
      Alert.alert('Error', 'Failed to save draft. Please try again.');
    }
  };

  const handleDelete = () => {
    setContent('');
    setFeedbackTypes([]);
    setServiceCategory(null);
    setLocation(null);
    setSelectedImages([]);
    setDeleteModalVisible(false);
    router.back();
  };

  const handleMediaSelect = async (source: 'gallery' | 'camera' | 'file') => {
    try {
      if (source === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Required', 'Camera permission is required to take photos.');
          return;
        }
        
        const result = await ImagePicker.launchCameraAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          quality: 0.8,
        });
        
        if (!result.canceled && result.assets.length > 0) {
          setSelectedImages(prev => [...prev, result.assets[0].uri]);
        }
      } else if (source === 'gallery') {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert('Permission Required', 'Gallery permission is required to select photos.');
          return;
        }
        
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsMultipleSelection: true,
          selectionLimit: 4 - selectedImages.length, // Max 4 images total
          quality: 0.8,
        });
        
        if (!result.canceled && result.assets.length > 0) {
          const newImages = result.assets.map((asset: { uri: string }) => asset.uri);
          setSelectedImages(prev => [...prev, ...newImages].slice(0, 4)); // Limit to 4 images
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    } finally {
      setMediaPickerModalVisible(false);
    }
  };

  const removeImage = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
  };

  const getFeedbackTypeLabel = () => {
    if (feedbackTypes.length === 0) return 'Feedback type';
    if (feedbackTypes.length === 1) return feedbackTypes[0];
    return `${feedbackTypes.length} types`;
  };

  const getServiceCategoryLabel = () => {
    return serviceCategory || 'Service category';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create feedback</Text>
        <TouchableOpacity 
          style={styles.deleteIconButton}
          onPress={() => setDeleteModalVisible(true)}
        >
          <TrashIcon />
        </TouchableOpacity>
      </View>

      {/* Dropdown Selectors */}
      <View style={styles.selectorRow}>
        <TouchableOpacity 
          style={styles.dropdownButton}
          onPress={() => setFeedbackTypeModalVisible(true)}
        >
          <CommentIcon />
          <Text style={styles.dropdownText}>{getFeedbackTypeLabel()}</Text>
          <ChevronDownIcon />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.dropdownButton}
          onPress={() => setServiceCategoryModalVisible(true)}
        >
          <CategoryIcon />
          <Text style={styles.dropdownText}>{getServiceCategoryLabel()}</Text>
          <ChevronDownIcon />
        </TouchableOpacity>
      </View>

      {/* Media Upload Area */}
      {selectedImages.length > 0 ? (
        <View style={styles.selectedImagesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.imagesScrollContent}>
            {selectedImages.map((uri, index) => (
              <View key={index} style={styles.imagePreviewContainer}>
                <Image source={{ uri }} style={styles.imagePreview} />
                <TouchableOpacity 
                  style={styles.removeImageButton}
                  onPress={() => removeImage(index)}
                >
                  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                    <Path d="M18 6L6 18M6 6l12 12" stroke="#FFFFFF" strokeWidth={2.5} strokeLinecap="round" />
                  </Svg>
                </TouchableOpacity>
              </View>
            ))}
            {selectedImages.length < 4 && (
              <TouchableOpacity 
                style={styles.addMoreImageButton}
                onPress={() => setMediaPickerModalVisible(true)}
              >
                <PlusIcon />
                <Text style={styles.addMoreText}>Add</Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      ) : (
        <TouchableOpacity 
          style={styles.mediaUploadArea}
          onPress={() => setMediaPickerModalVisible(true)}
        >
          <PlusIcon />
          <Text style={styles.mediaUploadText}>Add photo / video</Text>
        </TouchableOpacity>
      )}

      {/* Location Selector */}
      <TouchableOpacity 
        style={styles.locationButton}
        onPress={() => setLocationModalVisible(true)}
      >
        <LocationPinIcon />
        <Text style={styles.locationButtonText}>
          {location ? location.name : 'Select location'}
        </Text>
      </TouchableOpacity>

      {/* User Info & Input */}
      <View style={styles.userRow}>
        <DefaultAvatar />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.username || 'shytarsier'}</Text>
          <Text style={styles.userTag}>#0816</Text>
        </View>
      </View>

      <ScrollView style={styles.inputContainer}>
        <TextInput
          style={styles.contentInput}
          placeholder="Share your experience with us"
          placeholderTextColor="#9CA3AF"
          underlineColorAndroid="transparent"
          multiline
          value={content}
          onChangeText={setContent}
          textAlignVertical="top"
        />
      </ScrollView>

      {/* Bottom Buttons */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.draftsButton} onPress={handleSaveDraft} disabled={isLoading}>
          <DraftsIcon />
          <Text style={styles.draftsButtonText}>Drafts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.postButton, isLoading && { opacity: 0.6 }]} onPress={handlePost} disabled={isLoading}>
          <UploadIcon />
          <Text style={styles.postButtonText}>{isLoading ? 'Posting...' : 'Post'}</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <FeedbackTypeModal
        visible={feedbackTypeModalVisible}
        onClose={() => setFeedbackTypeModalVisible(false)}
        selected={feedbackTypes}
        onSelect={setFeedbackTypes}
      />

      <ServiceCategoryModal
        visible={serviceCategoryModalVisible}
        onClose={() => setServiceCategoryModalVisible(false)}
        selected={serviceCategory}
        onSelect={setServiceCategory}
      />

      <LocationModal
        visible={locationModalVisible}
        onClose={() => setLocationModalVisible(false)}
        selected={location}
        onSelect={setLocation}
      />

      <MediaPickerModal
        visible={mediaPickerModalVisible}
        onClose={() => setMediaPickerModalVisible(false)}
        onSelect={handleMediaSelect}
      />

      <DeleteConfirmModal
        visible={deleteModalVisible}
        onClose={() => setDeleteModalVisible(false)}
        onConfirm={handleDelete}
      />

      <ConfirmPostModal
        visible={confirmPostModalVisible}
        onClose={() => setConfirmPostModalVisible(false)}
        onConfirm={confirmPost}
        isLoading={isLoading}
      />

      <ConfirmDraftModal
        visible={confirmDraftModalVisible}
        onClose={() => setConfirmDraftModalVisible(false)}
        onConfirm={confirmDraft}
        isLoading={isLoading}
      />

      <SuccessModal
        visible={successModalVisible}
        onSeePost={handleSeePost}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  deleteIconButton: {
    padding: 10,
    backgroundColor: '#FEE2E2',
    borderRadius: 12,
  },
  selectorRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginBottom: 16,
  },
  dropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
    gap: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  mediaUploadArea: {
    marginHorizontal: 16,
    height: 200,
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  mediaUploadText: {
    fontSize: 16,
    color: Colors.primary,
    fontWeight: '500',
  },
  selectedImagesContainer: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  imagesScrollContent: {
    gap: 12,
  },
  imagePreviewContainer: {
    position: 'relative',
    width: 150,
    height: 150,
    borderRadius: 12,
    overflow: 'hidden',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
    backgroundColor: '#E5E7EB',
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addMoreImageButton: {
    width: 150,
    height: 150,
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
  },
  addMoreText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  locationButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#DCFCE7',
    borderRadius: 20,
    alignSelf: 'flex-start',
    gap: 6,
    marginBottom: 16,
  },
  locationButtonText: {
    fontSize: 14,
    color: '#22C55E',
    fontWeight: '500',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 8,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  userTag: {
    fontSize: 15,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  inputContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contentInput: {
    fontSize: 18,
    color: '#374151',
    lineHeight: 26,
  },
  bottomBar: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  draftsButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: '#E0EDFF',
    borderRadius: 12,
    gap: 8,
  },
  draftsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  postButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    gap: 8,
  },
  postButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '100%',
    maxWidth: 400,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalIconBg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  // Bottom Sheet styles
  bottomSheetOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheetBackdrop: {
    flex: 1,
  },
  bottomSheetContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  bottomSheetContentLarge: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 40,
    maxHeight: '70%',
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 16,
  },
  bottomSheetHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  bottomSheetTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  feedbackIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomSheetTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  bottomSheetSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  tipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  tipText: {
    fontSize: 14,
    color: '#6B7280',
  },
  feedbackOptions: {
    gap: 16,
    marginBottom: 20,
  },
  feedbackOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: Colors.primary,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  feedbackBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  feedbackBadgeText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  confirmButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  categoryScrollView: {
    maxHeight: 350,
  },
  categoryOptions: {
    gap: 16,
    marginBottom: 20,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryLeft: {
    flex: 1,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    alignSelf: 'flex-start',
    gap: 8,
    marginBottom: 4,
  },
  categoryPillSelected: {
    backgroundColor: '#E0EDFF',
  },
  categoryPillText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  categoryPillTextSelected: {
    color: Colors.primary,
  },
  categoryDescription: {
    fontSize: 13,
    color: '#9CA3AF',
    marginLeft: 4,
  },
  checkCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginVertical: 12,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  locationScrollView: {
    maxHeight: 400,
  },
  locationOptions: {
    gap: 16,
    marginBottom: 20,
  },
  locationOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  locationText: {
    fontSize: 16,
    color: '#374151',
  },
  mediaOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
  },
  mediaOption: {
    alignItems: 'center',
    gap: 10,
  },
  mediaIconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaLabel: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
  deleteMessage: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 24,
  },
  deleteButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#E0EDFF',
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  deleteButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Confirm Post Modal styles
  confirmMessage: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 24,
  },
  confirmButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  confirmPostButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmPostButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  confirmDraftButton: {
    flex: 1,
    paddingVertical: 14,
    backgroundColor: '#F59E0B',
    borderRadius: 12,
    alignItems: 'center',
  },
  confirmDraftButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  // Success Modal styles
  successModalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    width: '100%',
    maxWidth: 340,
    padding: 32,
    alignItems: 'center',
  },
  successIconContainer: {
    marginBottom: 24,
  },
  successIconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 28,
  },
  seePostButton: {
    width: '100%',
    paddingVertical: 16,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    alignItems: 'center',
  },
  seePostButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
