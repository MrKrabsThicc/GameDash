import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [activeTab, setActiveTab] = useState<'Home' | 'Library' | 'Social' | 'Store'>('Home');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0b0e0b" />
      
      {/* HEADER SECTION */}
      <View style={styles.header}>
        <View style={styles.profileContainer}>
          <View style={styles.avatarPlaceholder}>
            <Text style={{color: '#1FFF20', fontWeight: 'bold'}}>NX</Text>
          </View>
          <View>
            <Text style={styles.gamerTag}>NEXUS_SPARTAN</Text>
            <View style={styles.syncStatusRow}>
              <View style={[styles.statusDot, { backgroundColor: '#1FFF20' }]} />
              <Text style={styles.syncText}>Cloud Synced</Text>
            </View>
          </View>
        </View>
      </View>

      {/* DASHBOARD CONTENT BODY */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* QUICK STATS BANNER */}
        <View style={styles.statsBanner}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>437 hrs</Text>
            <Text style={styles.statLabel}>Playtime</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>1,450</Text>
            <Text style={styles.statLabel}>Achievements</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>#42</Text>
            <Text style={styles.statLabel}>Rank</Text>
          </View>
        </View>

        {/* RECENTLY PLAYED SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Libraries</Text>
        </View>

        <View style={styles.gameCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=60' }} 
            style={styles.gameImage} 
          />
          <View style={styles.gameInfo}>
            <Text style={styles.gameTitle}>Cyberpunk 2077</Text>
            <Text style={styles.gamePlaytime}>Steam • 142.5 hrs</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: '88%' }]} />
            </View>
          </View>
        </View>

        <View style={styles.gameCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1612287233002-ef1d217cb0c7?w=500&auto=format&fit=crop&q=60' }} 
            style={styles.gameImage} 
          />
          <View style={styles.gameInfo}>
            <Text style={styles.gameTitle}>Halo Infinite</Text>
            <Text style={styles.gamePlaytime}>Xbox • 85.0 hrs</Text>
            <View style={styles.progressBarBackground}>
              <View style={[styles.progressBarFill, { width: '94%' }]} />
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* BOTTOM NAVIGATION BAR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Home')}>
          <Text style={[styles.navText, activeTab === 'Home' && styles.navTextActive]}>🏠 Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Library')}>
          <Text style={[styles.navText, activeTab === 'Library' && styles.navTextActive]}>🎮 Library</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Social')}>
          <Text style={[styles.navText, activeTab === 'Social' && styles.navTextActive]}>👥 Social</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Store')}>
          <Text style={[styles.navText, activeTab === 'Store' && styles.navTextActive]}>🛒 Store</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0e0b',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1a261a',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#121f12',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#107C10',
    marginRight: 12,
  },
  gamerTag: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  syncStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  syncText: {
    color: '#8fa88f',
    fontSize: 11,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  statsBanner: {
    flexDirection: 'row',
    backgroundColor: '#121612',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    paddingVertical: 14,
    marginBottom: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    color: '#1FFF20',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#778877',
    fontSize: 10,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: '#1f2e1f',
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  gameCard: {
    backgroundColor: '#121612',
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    overflow: 'hidden',
  },
  gameImage: {
    width: '100%',
    height: 120,
  },
  gameInfo: {
    padding: 12,
  },
  gameTitle: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  gamePlaytime: {
    color: '#8fa88f',
    fontSize: 12,
    marginVertical: 4,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: '#1f2e1f',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 6,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1FFF20',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#070a07',
    borderTopWidth: 1,
    borderTopColor: '#162416',
    paddingVertical: 12,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#778877',
    fontSize: 12,
  },
  navTextActive: {
    color: '#1FFF20',
    fontWeight: 'bold',
  },
});
