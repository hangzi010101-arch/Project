"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

const carouselSlides = [
  {
    src: "/assets/carousel-fresh-vitamins.png",
    alt: "鲜果蔬菜与维矿保健品的清新搭配",
    label: "鲜果维矿组合",
    title: "新鲜果蔬搭配日常营养补充"
  },
  {
    src: "/assets/carousel-green-nutrition.png",
    alt: "绿叶蔬菜与蛋白益生菌保健品的简洁搭配",
    label: "轻食营养组合",
    title: "绿蔬鲜选搭配蛋白与益生菌"
  },
  {
    src: "/assets/carousel-gift-wellness.png",
    alt: "水果礼篮与滋补保健品的高级搭配",
    label: "礼盒滋补组合",
    title: "鲜果礼篮搭配精致保健品"
  }
] as const;

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formNote, setFormNote] = useState("");
  const [formTone, setFormTone] = useState<"success" | "error">("success");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlides.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  function handleConsultSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (!name || !phone) {
      setFormTone("error");
      setFormNote("请先填写姓名和联系电话。");
      return;
    }

    setFormTone("success");
    setFormNote("已记录咨询信息，请到店或电话确认预约。");
    form.reset();
  }

  return (
    <>
      <header className={`site-header ${isMenuOpen ? "menu-open" : ""}`}>
        <a className="brand" href="#top" aria-label="天合人康首页">
          <span className="brand-mark">TH</span>
          <span>
            <strong>天合人康</strong>
            <small>现代健康生活馆</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          <a href="#categories" onClick={() => setIsMenuOpen(false)}>精选品类</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)}>门店服务</a>
          <a href="#membership" onClick={() => setIsMenuOpen(false)}>会员权益</a>
          <a href="#visit" onClick={() => setIsMenuOpen(false)}>到店信息</a>
        </nav>
        <a className="header-action" href="tel:400-889-6628">电话咨询</a>
        <button
          className="menu-button"
          type="button"
          aria-label="打开导航"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <main id="top">
        <section className="hero section-band">
          <div className="hero-copy">
            <p className="eyebrow">果蔬鲜选 · 营养保健 · 到店咨询</p>
            <h1>把日常饮食和健康调养放在同一家店里。</h1>
            <p className="hero-text">
              天合人康面向社区家庭提供新鲜果蔬、保健品甄选、营养组合搭配和会员健康服务，
              让每一次购买都有清楚的建议和放心的来源。
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#visit">预约到店</a>
              <a className="secondary-button" href="#products">查看热销组合</a>
            </div>
            <dl className="hero-stats" aria-label="门店优势">
              <div>
                <dt>48h</dt>
                <dd>果蔬上新节奏</dd>
              </div>
              <div>
                <dt>6类</dt>
                <dd>健康品类覆盖</dd>
              </div>
              <div>
                <dt>1对1</dt>
                <dd>到店搭配建议</dd>
              </div>
            </dl>
          </div>
          <div className="hero-visual" aria-label="天合人康门店环境">
            <Image
              className="store-photo"
              src="/assets/store-interior.png"
              alt="天合人康门店环境，包含果蔬陈列和营养保健品货架"
              width={1400}
              height={900}
              priority
            />
            <div className="visual-card product-card">
              <span>今日鲜选</span>
              <strong>有机番茄 · 时令青菜 · 鲜橙</strong>
            </div>
            <div className="visual-card consult-card">
              <span>营养顾问</span>
              <strong>按家庭饮食习惯搭配</strong>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="服务承诺">
          <div>
            <strong>源头严选</strong>
            <span>果蔬每日分拣，保健产品按批次留档</span>
          </div>
          <div>
            <strong>明码陈列</strong>
            <span>货架分类清晰，适合反复选购</span>
          </div>
          <div>
            <strong>社区服务</strong>
            <span>支持到店咨询、会员提醒和礼盒搭配</span>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="section-heading">
            <p className="eyebrow">Selected Categories</p>
            <h2>把常买的健康需求分清楚。</h2>
          </div>
          <div className="category-grid">
            <article className="category-card fresh">
              <span className="category-icon">01</span>
              <h3>新鲜果蔬</h3>
              <p>当季蔬菜、低糖水果、沙拉食材和家庭常备菜，适合日常补充膳食纤维。</p>
            </article>
            <article className="category-card nutrition">
              <span className="category-icon">02</span>
              <h3>营养保健</h3>
              <p>蛋白粉、维矿营养、钙类补充、益生菌和中老年日常调养品。</p>
            </article>
            <article className="category-card gift">
              <span className="category-icon">03</span>
              <h3>节礼礼盒</h3>
              <p>果篮、滋补礼盒、家庭探访组合，可按预算和对象快速搭配。</p>
            </article>
            <article className="category-card member">
              <span className="category-icon">04</span>
              <h3>会员精选</h3>
              <p>复购提醒、季节推荐、会员价专区和家庭健康档案服务。</p>
            </article>
          </div>
        </section>

        <section className="section service-section" id="services">
          <div className="service-media product-carousel" aria-label="果蔬与保健品搭配轮播">
            <div className="carousel-track">
              {carouselSlides.map((slide, index) => (
                <article key={slide.src} className={`carousel-slide ${index === activeSlide ? "is-active" : ""}`}>
                  <Image src={slide.src} alt={slide.alt} width={1400} height={787} />
                  <div className="carousel-caption">
                    <span>{slide.label}</span>
                    <strong>{slide.title}</strong>
                  </div>
                </article>
              ))}
            </div>
            <div className="carousel-controls" aria-label="轮播控制">
              {carouselSlides.map((slide, index) => (
                <button
                  key={slide.src}
                  className={`carousel-dot ${index === activeSlide ? "is-active" : ""}`}
                  type="button"
                  aria-label={`显示${slide.label}`}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
          </div>
          <div className="service-content">
            <p className="eyebrow">In-store Service</p>
            <h2>不只卖产品，更帮你搭配适合的日常方案。</h2>
            <div className="service-list">
              <article>
                <h3>家庭营养搭配</h3>
                <p>根据年龄、饮食习惯和预算，组合果蔬、营养品和礼盒。</p>
              </article>
              <article>
                <h3>慢养人群专区</h3>
                <p>为中老年、上班族、恢复期人群提供清晰分类和购买建议。</p>
              </article>
              <article>
                <h3>到店复购提醒</h3>
                <p>会员可记录常购清单，按周期提醒补货，减少临时乱买。</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="products">
          <div className="section-heading compact">
            <p className="eyebrow">Popular Sets</p>
            <h2>门店热销组合</h2>
          </div>
          <div className="product-grid">
            <article className="product-tile">
              <div className="tile-image">
                <Image
                  src="/assets/carousel-fresh-vitamins.png"
                  alt="三日果蔬鲜选包的现场搭配图片"
                  fill
                />
              </div>
              <div>
                <span className="tag">日常鲜补</span>
                <h3>三日果蔬鲜选包</h3>
                <p>适合家庭冰箱常备，主打低负担、好搭配、更新鲜。</p>
              </div>
            </article>
            <article className="product-tile">
              <div className="tile-image">
                <Image
                  src="/assets/carousel-green-nutrition.png"
                  alt="蛋白维矿活力组的现场搭配图片"
                  fill
                />
              </div>
              <div>
                <span className="tag">营养补充</span>
                <h3>蛋白维矿活力组</h3>
                <p>适合上班族和中老年基础营养补充，到店可咨询用量。</p>
              </div>
            </article>
            <article className="product-tile">
              <div className="tile-image">
                <Image
                  src="/assets/carousel-gift-wellness.png"
                  alt="果篮滋补礼盒的现场搭配图片"
                  fill
                />
              </div>
              <div>
                <span className="tag">探访送礼</span>
                <h3>果篮滋补礼盒</h3>
                <p>节日、探望长辈和客户拜访常用，按预算现场搭配。</p>
              </div>
            </article>
          </div>
        </section>

        <section className="membership section-band" id="membership">
          <div>
            <p className="eyebrow">Member Care</p>
            <h2>会员买得更省，也更有计划。</h2>
            <p>
              加入天合人康会员后，可获得会员价专区、常购清单、季节营养提醒和生日礼遇。
              门店会优先推荐适合家庭长期使用的基础款，而不是一次性冲动消费。
            </p>
          </div>
          <div className="member-panel">
            <div className="member-card">
              <span>会员日</span>
              <strong>每周三</strong>
              <small>鲜果与营养品组合优惠</small>
            </div>
            <div className="member-card dark">
              <span>家庭档案</span>
              <strong>3人起</strong>
              <small>记录常购偏好与提醒周期</small>
            </div>
          </div>
        </section>

        <section className="section visit-section" id="visit">
          <div className="visit-card">
            <p className="eyebrow">Visit Store</p>
            <h2>欢迎到店体验天合人康。</h2>
            <div className="visit-info">
              <p><strong>门店地址：</strong>石家庄市桥西区新华西路470号</p>
              <p><strong>营业时间：</strong>08:30 - 21:00</p>
              <p><strong>咨询电话：</strong><a href="tel:400-889-6628">400-889-6628</a></p>
            </div>
            <div className="fresh-map" role="img" aria-label="天合人康门店位置示意图">
              <span className="map-road road-xinhua">新华西路</span>
              <span className="map-road road-west-ring">西二环南路</span>
              <span className="map-road road-branch branch-one" />
              <span className="map-road road-branch branch-two" />
              <span className="map-road road-branch branch-three" />
              <span className="map-poi poi-left">华西加油站</span>
              <span className="map-poi poi-right">石获南路</span>
              <span className="map-marker">
                <span className="marker-pin" />
                <span className="marker-label">
                  <strong>天合人康</strong>
                  <small>桥西区新华西路470号</small>
                </span>
              </span>
              <span className="map-leaf leaf-a" />
              <span className="map-leaf leaf-b" />
              <span className="map-fruit fruit-a" />
              <span className="map-fruit fruit-b" />
            </div>
            <div className="visit-actions">
              <a className="primary-button" href="tel:400-889-6628">立即电话咨询</a>
              <a className="secondary-button" href="#top">回到顶部</a>
            </div>
          </div>
          <form className="contact-form" aria-label="到店咨询表单" onSubmit={handleConsultSubmit}>
            <label>
              姓名
              <input type="text" name="name" placeholder="请输入姓名" />
            </label>
            <label>
              手机
              <input type="tel" name="phone" placeholder="请输入联系电话" />
            </label>
            <label>
              咨询内容
              <textarea name="message" rows={4} placeholder="例如：想了解中老年营养搭配" />
            </label>
            <button type="submit">提交到店咨询</button>
            <p className={`form-note ${formTone === "error" ? "is-error" : ""}`} role="status">{formNote}</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <strong>天合人康</strong>
        <span>果蔬鲜选 · 保健营养 · 社区健康生活馆</span>
      </footer>
    </>
  );
}
