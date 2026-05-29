import { useState } from 'react';
import { Banner } from '../../components/ui/Banner';
import { BannerImage } from '../../components/ui/BannerImage';
import { Bottom } from '../../components/ui/Bottom';
import type { TabBarItemConfig } from '../../components/ui/Bottom/TabBar';
import { Card } from '../../components/ui/Card';
import { Category, CategoryItem } from '../../components/ui/Category';
import { Image } from '../../components/ui/Image';
import { Searchbar } from '../../components/ui/Searchbar';
import { StatusBar } from '../../components/ui/StatusBar';
import { Thumbnail } from '../../components/ui/Thumbnail';
import { TopNav } from '../../components/ui/TopNav';
import styles from './TestPage.module.css';

const TAB_ITEMS: TabBarItemConfig[] = [
  { id: 'home', icon: 'home', label: '홈' },
  { id: 'benefit', icon: 'benefit', label: '혜택', hasNotification: true },
  { id: 'invest', icon: 'invest', label: '투자' },
  { id: 'all', icon: 'hamburger', label: '전체' },
];

const SAVINGS_BEAR_SRC = '/images/showcase/image-savings-bear.png';

export function TestPage() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [bannerIndex] = useState<number>(0);

  return (
    <div className={styles.page}>
      <div className={styles.statusBarSlot}>
        <StatusBar time="9:41" />
        <TopNav title="라이언" hasNotification />
      </div>

      <div className={styles.searchbarRow}>
        <Searchbar label="전세 계약 전, 안전계약 컨설팅 받아요" />
      </div>

      <section className={styles.bannerSection} aria-label="프로모션 배너">
        <Banner
          caption="종소세 신고하기 기간이에요!"
          title="종소세 신고부터 계산까지 한번에"
          currentIndex={bannerIndex}
          total={3}
          illustration={<BannerImage src="/images/home/banner-tax.png" alt="종소세 배너 이미지" />}
        />
      </section>

      <nav className={styles.categorySection} aria-label="빠른 메뉴">
        <Category>
          <CategoryItem icon="id-card" label="모바일신분증" />
          <CategoryItem label="내 계좌" />
          <CategoryItem label="해외여행 예약" />
        </Category>
      </nav>

      <section className={styles.cardSection} aria-label="내 통장">
        <Card
          variant="lg"
          title="지출 통장"
          amount="1,500,211원"
          thumbnail={<Thumbnail variant="default" size={32} />}
          actions={[{ label: '카드신청' }, { label: '이체' }]}
          bottomRows={[
            { label: '세이프박스', value: '130,437원' },
            {
              label: '저금통',
              value: <Image src={SAVINGS_BEAR_SRC} alt="저금통 캐릭터" size={32} />,
            },
          ]}
        />
        <Card
          variant="sm"
          title="한달 적금"
          amount="50,000원"
          showTitleStar={false}
          thumbnail={
            <Thumbnail
              variant="avatar"
              src="/images/home/thumbnail-avatar-savings.png"
              alt="한달 적금"
              size={32}
            />
          }
        />
        <Card
          className={styles.cardSmPositive}
          variant="sm"
          title="모임 통장"
          amount="50,000원"
          showTitleStar={false}
          thumbnail={
            <Thumbnail
              variant="photo"
              src="/images/home/thumbnail-photo-gathering.png"
              alt="모임 통장"
              size={32}
            />
          }
        />
      </section>

      <div className={styles.bottomDock}>
        <Bottom items={TAB_ITEMS} activeId={activeTab} onChange={setActiveTab} fabState="default" />
      </div>
    </div>
  );
}
