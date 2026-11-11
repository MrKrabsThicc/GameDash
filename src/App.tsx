import React, { useState, useEffect } from 'react';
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
  FlatList,
  ActivityIndicator
} from 'react-native';
import { Ionicons, MaterialCommunityIcons, FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// --- MOCK DATA TYPES ---
interface Game {
  id: string;
  title: string;
  platform: 'Steam' | 'Xbox';
  playtime: string;
  lastPlayed: string;
  image: string;
  achievementProgress: number; // percentage
}

interface Achievement {
  id: string;
  gameTitle: string;
  title: string;
  description: string;
  unlockedAt: string;
  gamerscore?: number;
  icon: string;
}

interface Purchase {
  id: string;
  title: string;
  platform: 'Steam' | 'Xbox';
  price: string;
  date: string;
  image: string;
}

interface NewsItem {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  image: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'Home' | 'Library' | 'Social' | 'Store'>('Home');
  const [isSynced, setIsSynced] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);

  // Mock Connected Libraries Data
  const recentGames: Game[] = [
    {
      id: '1',
      title: 'Cyberpunk 2077',
      platform: 'Steam',
      playtime: '142.5 hrs',
      lastPlayed: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&auto=format&fit=crop&q=60',
      achievementProgress: 88,
    },
    {
      id: '2',
      title: 'Halo Infinite',
      platform: 'Xbox',
      playtime: '85.0 hrs',
      lastPlayed: 'Yesterday',
      image: 'https://images.unsplash.com/photo-1612287233002-ef1d217cb0c7?w=500&auto=format&fit=crop&q=60',
      achievementProgress: 94,
    },
    {
      id: '3',
      title: 'Elden Ring',
      platform: 'Steam',
      playtime: '210.1 hrs',
      lastPlayed: '3 days ago',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500&auto=format&fit=crop&q=60',
      achievementProgress: 72,
    },
  ];

  const recentAchievements: Achievement[] = [
    {
      id: 'a1',
      gameTitle: 'Halo Infinite',
      title: 'Legendary Execution',
      description: 'Complete all missions on Legendary difficulty solo.',
      unlockedAt: 'Today, 4:15 PM',
      gamerscore: 150,
      icon: 'trophy',
    },
    {
      id: 'a2',
      gameTitle: 'Cyberpunk 2077',
      title: 'The Wandering Fool',
      description: 'Find all tarot graffitis.',
      unlockedAt: 'Yesterday',
      gamerscore: 50,
      icon: 'medal',
    },
  ];

  const recentPurchases: Purchase[] = [
    {
      id: 'p1',
      title: 'Baldur\'s Gate 3',
      platform: 'Steam',
      price: '$59.99',
      date: 'Oct 12, 2023',
      image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500&auto=format&fit=crop&q=60',
    }
  ];

  const newsFeed: NewsItem[] = [
    {
      id: 'n1',
      title: 'Xbox Cloud Gaming rolling out keyboard & mouse support for web browsers.',
      source: 'Xbox Wire',
      timeAgo: '1h ago',
      image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=60',
    },
    {
      id: 'n2',
      title: 'Steam Next Fest: Top 10 most anticipated strategy demos to play now.',
      source: 'Steam Community',
      timeAgo: '4h ago',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&auto=format&fit=crop&q=60',
    }
  ];

  const triggerCloudSync = () => {
    setLoading(true);
    setTimeout(() => {
      setIsSynced(true);
      setLoading(false);
    }, 1200);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#050805" />
      
      {/* HEADER SECTION */}
      <View style={styles.header}>
        <View style={styles.profileContainer}>
          <View style={styles.avatarPlaceholder}>
            <Ionicons name="person" size={24} color="#1FFF20" />
          </View>
          <View>
            <Text style={styles.gamerTag}>NEXUS_SPARTAN</Text>
            <View style={styles.syncStatusRow}>
              <View style={[styles.statusDot, { backgroundColor: isSynced ? '#1FFF20' : '#ffaa00' }]} />
              <Text style={styles.syncText}>{isSynced ? 'Cloud Synced' : 'Syncing...'}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.syncButton} onPress={triggerCloudSync}>
          {loading ? (
            <ActivityIndicator size="small" color="#1FFF20" />
          ) : (
            <Ionicons name="cloud-done-outline" size={24} color="#1FFF20" />
          )}
        </TouchableOpacity>
      </View>

      {/* DASHBOARD CONTENT BODY */}
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* QUICK STATS BANNER */}
        <View style={styles.statsBanner}>
          <View style={styles.statBox}>
            <Text style={styles.statValue}>437 hrs</Text>
            <Text style={styles.statLabel}>Total Playtime</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>1,450</Text>
            <Text style={styles.statLabel}>Achievements</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statValue}>#42</Text>
            <Text style={styles.statLabel}>Global Rank</Text>
          </View>
        </View>

        {/* RECENTLY PLAYED SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Active Sessions & Libraries</Text>
          <TouchableOpacity><Text style={styles.seeAllText}>Manage</Text></TouchableOpacity>
        </View>

        <FlatList
          horizontal
          data={recentGames}
          keyExtractor={(item) => item.id}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.gameCard}>
              <Image source={{ uri: item.image }} style={styles.gameImage} />
              <View style={styles.platformBadge}>
                <MaterialCommunityIcons 
                  name={item.platform === 'Xbox' ? 'microsoft-xbox' : 'steam'} 
                  size={14} 
                  color="#fff" 
                />
                <Text style={styles.platformBadgeText}>{item.platform}</Text>
              </View>
              <View style={styles.gameInfo}>
                <Text style={styles.gameTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.gamePlaytime}>{item.playtime} • {item.lastPlayed}</Text>
                
                {/* Progress bar */}
                <View style={styles.progressBarBackground}>
                  <View style={[styles.progressBarFill, { width: `${item.achievementProgress}%` }]} />
                </View>
                <Text style={styles.progressText}>{item.achievementProgress}% Completed</Text>
              </View>
            </View>
          )}
        />

        {/* RECENT ACHIEVEMENTS WALL */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={styles.sectionTitle}>Achievement Wall</Text>
          <Ionicons name="share-social-outline" size={20} color="#1FFF20" />
        </View>

        {recentAchievements.map((ach) => (
          <View key={ach.id} style={styles.achievementCard}>
            <View style={styles.achievementIconBox}>
              <FontAwesome5 name={ach.icon} size={20} color="#1FFF20" />
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={styles.achievementTopRow}>
                <Text style={styles.achievementGameTag}>{ach.gameTitle}</Text>
                <Text style={styles.achievementGamerScore}>+{ach.gamerscore} G</Text>
              </View>
              <Text style={styles.achievementTitle}>{ach.title}</Text>
              <Text style={styles.achievementDesc}>{ach.description}</Text>
              <Text style={styles.achievementTime}>{ach.unlockedAt}</Text>
            </View>
          </View>
        ))}

        {/* RECENT PURCHASES & TRANSACTIONS */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={styles.sectionTitle}>Recent Acquisitions</Text>
        </View>
        {recentPurchases.map((pur) => (
          <View key={pur.id} style={styles.purchaseCard}>
            <Image source={{ uri: pur.image }} style={styles.purchaseImage} />
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.purchaseTitle}>{pur.title}</Text>
              <Text style={styles.purchasePlatform}>Purchased on {pur.platform} • {pur.date}</Text>
            </View>
            <Text style={styles.purchasePrice}>{pur.price}</Text>
          </View>
        ))}

        {/* GAMING NEWS FEED */}
        <View style={[styles.sectionHeader, { marginTop: 24 }]}>
          <Text style={styles.sectionTitle}>Ecosystem Feed & News</Text>
        </View>

        {newsFeed.map((news) => (
          <View key={news.id} style={styles.newsCard}>
            <Image source={{ uri: news.image }} style={styles.newsImage} />
            <View style={styles.newsContent}>
              <View style={styles.newsMetaRow}>
                <Text style={styles.newsSource}>{news.source}</Text>
                <Text style={styles.newsTime}>{news.timeAgo}</Text>
              </View>
              <Text style={styles.newsTitle}>{news.title}</Text>
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* BOTTOM NAVIGATION BAR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Home')}>
          <Ionicons name="home" size={22} color={activeTab === 'Home' ? '#1FFF20' : '#778877'} />
          <Text style={[styles.navText, activeTab === 'Home' && styles.navTextActive]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Library')}>
          <Ionicons name="game-controller" size={22} color={activeTab === 'Library' ? '#1FFF20' : '#778877'} />
          <Text style={[styles.navText, activeTab === 'Library' && styles.navTextActive]}>Library</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Social')}>
          <Ionicons name="people" size={22} color={activeTab === 'Social' ? '#1FFF20' : '#778877'} />
          <Text style={[styles.navText, activeTab === 'Social' && styles.navTextActive]}>Social</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab('Store')}>
          <Ionicons name="cart" size={22} color={activeTab === 'Store' ? '#1FFF20' : '#778877'} />
          <Text style={[styles.navText, activeTab === 'Store' && styles.navTextActive]}>Store</Text>
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

// --- STYLING (Xbox Series X Vibe: OLED Black, Neon Green, Dark Steel) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0b0e0b', // Deep OLED/Xbox Black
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
  syncButton: {
    padding: 8,
    backgroundColor: '#121f12',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#107C10',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  seeAllText: {
    color: '#1FFF20',
    fontSize: 12,
  },
  gameCard: {
    width: width * 0.55,
    backgroundColor: '#121612',
    borderRadius: 12,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    overflow: 'hidden',
    position: 'relative',
  },
  gameImage: {
    width: '100%',
    height: 110,
  },
  platformBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  platformBadgeText: {
    color: '#fff',
    fontSize: 10,
    marginLeft: 4,
    fontWeight: '600',
  },
  gameInfo: {
    padding: 10,
  },
  gameTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  gamePlaytime: {
    color: '#8fa88f',
    fontSize: 11,
    marginVertical: 4,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: '#1f2e1f',
    borderRadius: 2,
    overflow: 'hidden',
    marginTop: 4,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#1FFF20',
  },
  progressText: {
    color: '#668066',
    fontSize: 9,
    marginTop: 4,
  },
  achievementCard: {
    flexDirection: 'row',
    backgroundColor: '#121612',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    alignItems: 'center',
  },
  achievementIconBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#162416',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#107C10',
  },
  achievementTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  achievementGameTag: {
    color: '#778877',
    fontSize: 10,
    textTransform: 'uppercase',
  },
  achievementGamerScore: {
    color: '#1FFF20',
    fontSize: 11,
    fontWeight: 'bold',
  },
  achievementTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 2,
  },
  achievementDesc: {
    color: '#99aa99',
    fontSize: 11,
    marginTop: 1,
  },
  achievementTime: {
    color: '#556655',
    fontSize: 10,
    marginTop: 4,
  },
  purchaseCard: {
    flexDirection: 'row',
    backgroundColor: '#121612',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    alignItems: 'center',
  },
  purchaseImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
  },
  purchaseTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  purchasePlatform: {
    color: '#778877',
    fontSize: 11,
    marginTop: 2,
  },
  purchasePrice: {
    color: '#1FFF20',
    fontSize: 13,
    fontWeight: 'bold',
  },
  newsCard: {
    backgroundColor: '#121612',
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#1f2e1f',
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 130,
  },
  newsContent: {
    padding: 12,
  },
  newsMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  newsSource: {
    color: '#107C10',
    fontSize: 11,
    fontWeight: 'bold',
  },
  newsTime: {
    color: '#668066',
    fontSize: 11,
  },
  newsTitle: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#070a07',
    borderTopWidth: 1,
    borderTopColor: '#162416',
    paddingVertical: 10,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    color: '#778877',
    fontSize: 10,
    marginTop: 2,
  },
  navTextActive: {
    color: '#1FFF20',
  },
});