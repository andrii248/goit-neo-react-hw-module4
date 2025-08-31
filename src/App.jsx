import { use, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import SearchBar from "./components/SearchBar/SearchBar";
import toast, { Toaster } from "react-hot-toast";
import fetchImages from "./services/api";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import { useEffect } from "react";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchName, setSearchName] = useState("");
  const [page, setPage] = useState(1);
  const perPage = 12;
  const [totalImages, setTotalImages] = useState(null);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  useEffect(() => {
    if (!searchName) return;

    const loadImages = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await fetchImages(searchName, page, perPage);
        const data = response.data;

        if (!data.results || data.results.length === 0) {
          toast.error("No images found for your query.");
          setTotalImages(0);
          setLoading(false);
          return;
        }

        setImages((prev) =>
          page === 1 ? data.results : [...prev, ...data.results]
        );
        setTotalImages(data.total || null);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, [searchName, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target.elements.search.value.trim();

    if (!query) {
      toast.error("Please enter your query for image search.");
      return;
    }
    if (query === searchName) return;

    setSearchName(query);
    setPage(1);
    setImages([]);
    setTotalImages(null);
  };

  const handleLoadMore = () => {
    setPage((prev) => prev + 1);
  };

  const openModal = (image) => {
    setCurrentImage(image);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const isEnd = totalImages !== null && images.length >= totalImages;

  return (
    <div className="container">
      <SearchBar handleSubmit={handleSubmit} />
      <Toaster />
      {error && <ErrorMessage message={error} />}
      <ImageGallery gallery={images} onImageClick={openModal} />
      {loading && <Loader />}
      {!isEnd && !loading && images.length > 0 && (
        <LoadMoreBtn handleLoadMoreBtn={handleLoadMore} />
      )}
      <ImageModal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        image={currentImage}
      />
    </div>
  );
}

export default App;
