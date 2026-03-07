export interface Event {
  id: string
  title: string
  description: string
  coverImage: string
  location: string
  startDate: string
  endDate: string
  maxVolunteers: number
  currentVolunteers: number
  status: 'open' | 'closed' | 'completed'
  category: Category
  organizerName: string
}

export interface Category {
  id: string
  name: string
  icon: string
  color: string
  count: number
}

export interface Stats {
  totalVolunteers: number
  totalEvents: number
  totalHours: number
  totalOrganizations: number
}

export const useMockData = () => {
  const categories: Category[] = [
    { id: '1', name: 'สิ่งแวดล้อม', icon: 'i-lucide-trees', color: '#10B981', count: 24 },
    { id: '2', name: 'การศึกษา', icon: 'i-lucide-book-open', color: '#6366F1', count: 18 },
    { id: '3', name: 'สาธารณสุข', icon: 'i-lucide-heart-pulse', color: '#EF4444', count: 12 },
    { id: '4', name: 'ผู้สูงอายุ', icon: 'i-lucide-hand-heart', color: '#F59E0B', count: 15 },
    { id: '5', name: 'เด็กและเยาวชน', icon: 'i-lucide-baby', color: '#EC4899', count: 20 },
    { id: '6', name: 'สัตว์', icon: 'i-lucide-paw-print', color: '#8B5CF6', count: 9 }
  ]

  const events: Event[] = [
    {
      id: '1',
      title: 'ปลูกป่าชายเลน อ่าวไทย',
      description: 'ร่วมกันปลูกต้นโกงกางและพันธุ์ไม้ชายเลน เพื่อฟื้นฟูระบบนิเวศชายฝั่งทะเลอ่าวไทย กิจกรรมนี้เหมาะสำหรับทุกเพศทุกวัย มาร่วมสร้างผืนป่าชายเลนให้กลับมาอุดมสมบูรณ์อีกครั้ง พร้อมเรียนรู้เกี่ยวกับระบบนิเวศทางทะเล',
      coverImage: '/images/mangrove.png',
      location: 'จ.สมุทรสงคราม',
      startDate: '2026-04-15T08:00:00',
      endDate: '2026-04-15T16:00:00',
      maxVolunteers: 50,
      currentVolunteers: 32,
      status: 'open',
      category: categories[0]!,
      organizerName: 'มูลนิธิรักษ์ป่าชายเลน'
    },
    {
      id: '2',
      title: 'สอนหนังสือเด็กชายแดน',
      description: 'อาสาสมัครสอนภาษาอังกฤษและคณิตศาสตร์ให้เด็กนักเรียนในพื้นที่ห่างไกลบริเวณชายแดนไทย-เมียนมาร์ เพื่อเปิดโอกาสทางการศึกษาและพัฒนาทักษะที่จำเป็น',
      coverImage: '/images/teaching.png',
      location: 'จ.ตาก',
      startDate: '2026-04-20T09:00:00',
      endDate: '2026-04-22T15:00:00',
      maxVolunteers: 20,
      currentVolunteers: 14,
      status: 'open',
      category: categories[1]!,
      organizerName: 'กลุ่มอาสาเพื่อการศึกษา'
    },
    {
      id: '3',
      title: 'ตรวจสุขภาพชุมชน ฟรี',
      description: 'กิจกรรมตรวจสุขภาพเบื้องต้นฟรี สำหรับชุมชนรอบนอกกรุงเทพฯ ให้บริการวัดความดัน ตรวจน้ำตาลในเลือด ให้คำปรึกษาสุขภาพ และแจกยาสามัญประจำบ้าน',
      coverImage: '/images/health.png',
      location: 'จ.นนทบุรี',
      startDate: '2026-05-01T07:00:00',
      endDate: '2026-05-01T14:00:00',
      maxVolunteers: 30,
      currentVolunteers: 28,
      status: 'open',
      category: categories[2]!,
      organizerName: 'สมาคมแพทย์อาสา'
    },
    {
      id: '4',
      title: 'เยี่ยมบ้านผู้สูงอายุ',
      description: 'ร่วมเยี่ยมเยียนผู้สูงอายุที่อาศัยอยู่ตามลำพัง มอบสิ่งของจำเป็น พูดคุยให้กำลังใจ และช่วยทำความสะอาดบ้าน เพื่อสร้างรอยยิ้มและความอบอุ่นให้ผู้สูงวัย',
      coverImage: '/images/elderly.png',
      location: 'กรุงเทพฯ',
      startDate: '2026-04-28T09:00:00',
      endDate: '2026-04-28T15:00:00',
      maxVolunteers: 25,
      currentVolunteers: 10,
      status: 'open',
      category: categories[3]!,
      organizerName: 'มูลนิธิช่วยเหลือผู้สูงอายุ'
    },
    {
      id: '5',
      title: 'ค่ายวิทยาศาสตร์เด็กชนบท',
      description: 'จัดค่ายวิทยาศาสตร์สำหรับเด็กๆ ในพื้นที่ชนบท เพื่อจุดประกายความสนใจในวิทยาศาสตร์ มีกิจกรรมทดลอง สร้างจรวดน้ำ และดูดาว',
      coverImage: '/images/science.png',
      location: 'จ.เชียงราย',
      startDate: '2026-05-10T08:00:00',
      endDate: '2026-05-12T16:00:00',
      maxVolunteers: 15,
      currentVolunteers: 15,
      status: 'closed',
      category: categories[4]!,
      organizerName: 'สมาคมวิทยาศาสตร์เพื่อเยาวชน'
    },
    {
      id: '6',
      title: 'ช่วยเหลือสุนัขจรจัด',
      description: 'ร่วมดูแลสุนัขจรจัดที่ศูนย์พักพิง อาบน้ำ ให้อาหาร ช่วยหาบ้านใหม่ และร่วมรณรงค์ทำหมันเพื่อควบคุมประชากรสุนัขจรจัดอย่างยั่งยืน',
      coverImage: '/images/dogs.png',
      location: 'จ.นครปฐม',
      startDate: '2026-04-25T09:00:00',
      endDate: '2026-04-25T16:00:00',
      maxVolunteers: 40,
      currentVolunteers: 22,
      status: 'open',
      category: categories[5]!,
      organizerName: 'มูลนิธิเพื่อนสัตว์'
    }
  ]

  const stats: Stats = {
    totalVolunteers: 2847,
    totalEvents: 156,
    totalHours: 12540,
    totalOrganizations: 48
  }

  const getEventById = (id: string) => {
    return events.find(e => e.id === id)
  }

  const getEventsByCategory = (categoryId: string) => {
    return events.filter(e => e.category.id === categoryId)
  }

  const getFeaturedEvents = () => {
    return events.filter(e => e.status === 'open').slice(0, 4)
  }

  return {
    events,
    categories,
    stats,
    getEventById,
    getEventsByCategory,
    getFeaturedEvents
  }
}
