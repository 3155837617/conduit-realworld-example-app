import { Link } from "react-router-dom";
import dateFormatter from "../../helpers/dateFormatter";
import Avatar from "../Avatar";

function ArticleMeta({ author, children, createdAt, isDetailPage = false }) {
  const { bio, followersCount, following, image, username } = author || {};
  // 生成首字母徽章内容，空/不存在username时显示?
  const initialChar = username && typeof username === 'string' && username.trim().length > 0 
    ? username.trim().charAt(0).toUpperCase() 
    : '?';

  return (
    <div className="article-meta">
      {/* 非详情页渲染原有头像组件，首页列表完全不受影响 */}
      {!isDetailPage && (
        <Link
          state={{ bio, followersCount, following, image }}
          to={`/profile/${username}`}
        >
          <Avatar alt={username || 'author'} src={image} />
        </Link>
      )}
      <div className="info" style={{ display: 'flex', alignItems: 'center' }}>
        {/* 仅文章详情页渲染静态首字母圆形徽章，无任何交互逻辑 */}
        {isDetailPage && (
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: '#e5e7eb',
              color: '#1f2937',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '6px',
              border: 'none',
              flexShrink: 0,
              fontSize: '14px',
              fontWeight: 500,
              userSelect: 'none',
              cursor: 'default'
            }}
          >
            {initialChar}
          </span>
        )}
        <Link
          className="author"
          state={{ bio, followersCount, following, image }}
          to={`/profile/${username}`}
        >
          {username || 'Unknown Author'}
        </Link>
        <span className="date">{dateFormatter(createdAt)}</span>
      </div>
      {/* 透传所有子元素，完全保留关注、收藏、评论按钮原有功能 */}
      {children}
    </div>
  );
}

export default ArticleMeta;
