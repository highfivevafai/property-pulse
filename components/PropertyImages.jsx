'use client'
import Image from "next/image";
import { Gallery, Item } from "react-photoswipe-gallery";

const PropertyImages = ({images}) => {
  return (
    <Gallery>
      <section className='bg-blue-50 p-4'>
        <div className="container mx-auto">
          { images.length === 1 ? (
            <Item
              original={images[0]}
              thumbnail={images[0]}
              width="1800"
              height="1200"
            >
              {({ ref, open }) => (
              <Image
                src={images[0]}
                ref={ref}
                onClick={open}
                alt=''
                className='object-cover h-[400px] mx-auto rounded-xl cursor-pointer'
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: '400px' }}
                priority={true}
              />
              )}
            </Item>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {images.map((image, index) => (
                <div key={index} className={`${
                  images.length === 3 && index === 2
                    ? 'col-span-2'
                    : 'col-span-1'
                }`}>
                <Item
                  original={image}
                  thumbnail={image}
                  width="1800"
                  height="1200"
                >
                  {({ ref, open }) => (
                  <Image
                    src={image}
                    ref={ref}
                    onClick={open}
                    alt=''
                    className='object-cover h-[400px] w-full rounded-xl cursor-pointer'
                    width={0}
                    height={0}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ width: '100%', height: '400px' }}
                    priority={index < 2}
                  />
                  )}
                </Item>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </Gallery> 
   );
}
 
export default PropertyImages;
